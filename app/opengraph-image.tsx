import { ImageResponse } from "next/og";

export const alt = "Muhammad Ali Shibli — Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#080a09",
          color: "#f1f2ec",
          fontFamily: "sans-serif",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(184,255,69,0.22), transparent 45%), linear-gradient(rgba(241,242,236,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(241,242,236,0.05) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 80px 80px, 80px 80px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#8f958f", letterSpacing: 4 }}>
          <span>MAS.</span>
          <span style={{ display: "flex", alignItems: "center", color: "#b8ff45" }}>
            <span style={{ width: 14, height: 14, borderRadius: 14, background: "#b8ff45", marginRight: 14 }} />
            AVAILABLE FOR PROJECTS
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 0.95, letterSpacing: -4, fontWeight: 600 }}>
          <span>Building Digital</span>
          <span>Experiences That</span>
          <span>
            Move&nbsp;<span style={{ color: "#b8ff45" }}>Beyond Code.</span>
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#8f958f" }}>
          <span style={{ color: "#f1f2ec" }}>Muhammad Ali Shibli — Full-Stack Developer</span>
          <span>alishibli.site</span>
        </div>
      </div>
    ),
    size,
  );
}
