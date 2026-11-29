import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

const LIMITS = { name: 120, email: 254, message: 5000 };

function escapeHtml(text: string) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

const bad = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
    // Malformed bodies are a client error, not a send failure
    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return bad('Invalid request');
    }

    const { name, email, message } = (body ?? {}) as Record<string, unknown>;
    const n = typeof name === 'string' ? name.trim() : '';
    const e = typeof email === 'string' ? email.trim() : '';
    const m = typeof message === 'string' ? message.trim() : '';

    if (!n || !e || !m) return bad('All fields are required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || e.length > LIMITS.email) return bad('Invalid email address');
    if (n.length > LIMITS.name) return bad(`Name must be under ${LIMITS.name} characters`);
    if (m.length > LIMITS.message) return bad(`Message must be under ${LIMITS.message} characters`);

    if (!resend) {
        console.error('Contact form: RESEND_API_KEY is not set');
        return bad('Email service is not configured. Please email me directly.', 503);
    }

    const from = process.env.RESEND_FROM?.trim() || 'Portfolio Contact <onboarding@resend.dev>';
    const to = process.env.CONTACT_TO_EMAIL?.trim() || 'alimirza0006@gmail.com';

    try {
        // Resend v6 reports API failures in `error` instead of throwing
        const { data, error } = await resend.emails.send({
            from,
            to,
            replyTo: e,
            subject: `Portfolio contact from ${n.slice(0, LIMITS.name)}`,
            html: `
                <h2>New contact form submission</h2>
                <p><strong>Name:</strong> ${escapeHtml(n)}</p>
                <p><strong>Email:</strong> ${escapeHtml(e)}</p>
                <p><strong>Message:</strong></p>
                <p>${escapeHtml(m).replace(/\n/g, '<br>')}</p>
            `,
            text: `Name: ${n}\nEmail: ${e}\n\n${m}`,
        });

        if (error || !data?.id) {
            console.error('Contact form: Resend rejected the email', error);
            return bad('Could not send your message right now. Please email me directly.', 502);
        }

        // Only the message id goes back to the browser
        return NextResponse.json({ message: 'Email sent successfully', id: data.id }, { status: 200 });
    } catch (err) {
        console.error('Contact form: send failed', err);
        return bad('Could not send your message right now. Please email me directly.', 502);
    }
}
