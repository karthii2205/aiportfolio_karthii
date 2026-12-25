import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

export const alt = `${profile.name} — ${profile.role}`;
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
          justifyContent: "center",
          padding: 80,
          backgroundColor: "#05050A",
          backgroundImage:
            "radial-gradient(circle at 80% 0%, rgba(124,108,255,0.45), rgba(5,5,10,0) 55%)",
          color: "#F2F2F7",
        }}
      >
        <div style={{ fontSize: 26, color: "#9B8DFF", letterSpacing: 4 }}>
          AI &amp; DATA SCIENCE · GENERATIVE AI
        </div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 24 }}>{profile.name}</div>
        <div style={{ fontSize: 34, color: "#8A8A99", marginTop: 24, maxWidth: 900 }}>
          {profile.tagline}
        </div>
      </div>
    ),
    size
  );
}
