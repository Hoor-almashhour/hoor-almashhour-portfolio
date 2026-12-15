import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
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
          background: "#07080a",
          backgroundImage:
            "linear-gradient(#1c2026 1px, transparent 1px), linear-gradient(90deg, #1c2026 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          color: "#e6e9ee",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#3dffa2" }}>~/home $ whoami</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -2, textTransform: "uppercase" }}>
            {site.name}
          </div>
          <div style={{ display: "flex", marginTop: 16, fontSize: 40, color: "#3dffa2" }}>{site.role}</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#9aa3b2" }}>
          React · Next.js · TypeScript · Supabase
        </div>
      </div>
    ),
    size,
  );
}
