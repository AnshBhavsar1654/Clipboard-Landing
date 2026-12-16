import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "ClipBoardSync shares your clipboard between Windows and your phone over Wi-Fi.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const icon = await readFile(path.join(process.cwd(), "public", "icon.png"));
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#f5f5f7", color: "#17181c", padding: 68, gap: 42 }}>
      <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 27 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${icon.toString("base64")}`} alt="" width={42} height={42} />
          ClipBoardSync
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 600, lineHeight: 1.06, letterSpacing: -3, marginTop: 34 }}>
          Your clipboard. Across your devices.
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#62666f", marginTop: 26 }}>
          Text, photos and files over your own Wi-Fi.
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column", width: 330, gap: 22, borderRadius: 12, background: "#191b1f", color: "#f5f5f5" }}>
        <div style={{ display: "flex", justifyContent: "center", width: 235, border: "1px solid #595f69", borderRadius: 7, padding: 20, fontSize: 27 }}>Windows PC</div>
        <span style={{ color: "#ff6b5b", fontSize: 46, lineHeight: 1 }}>↕</span>
        <div style={{ display: "flex", justifyContent: "center", width: 235, border: "1px solid #595f69", borderRadius: 7, padding: 20, fontSize: 27 }}>Phone browser</div>
      </div>
    </div>,
    size,
  );
}
