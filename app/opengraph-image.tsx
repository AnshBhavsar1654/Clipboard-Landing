import { ImageResponse } from "next/og";

export const alt = "ClipBoardSync: copy on your PC, paste on your phone";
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
          padding: 96,
          background: "#181818",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32, fontWeight: 600 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: "#7d92ff" }} />
          ClipBoardSync
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 48,
            fontSize: 96,
            fontWeight: 600,
            lineHeight: 1,
            letterSpacing: -3,
            backgroundImage: "linear-gradient(to right, #ffffff, #9b9b9b)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          <span>Copy on your PC.</span>
          <span>Paste on your phone.</span>
        </div>
        <div style={{ marginTop: 40, fontSize: 32, color: "#a8a8ad" }}>
          Free for Windows. No cloud, no account, no phone app.
        </div>
      </div>
    ),
    size,
  );
}
