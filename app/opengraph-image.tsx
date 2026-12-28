import { ImageResponse } from "next/og";

export const alt = "ManishAI: websites and WhatsApp auto-reply for Indian businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#1F45C7", color: "white" }}>
        <div style={{ fontSize: 34 }}>ManishAI</div>
        <div style={{ fontSize: 76, marginTop: 24, lineHeight: 1.15 }}>Your website gets the enquiry. Your AI books it.</div>
        <div style={{ fontSize: 32, marginTop: 36 }}>Websites and WhatsApp auto-reply for local businesses</div>
      </div>
    ),
    size
  );
}