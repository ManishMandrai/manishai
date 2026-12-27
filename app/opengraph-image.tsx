import { ImageResponse } from "next/og";

export const alt = "Manish AI: WhatsApp AI assistant for Indian businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#111827", color: "white" }}>
        <div style={{ fontSize: 34, color: "#93C5FD" }}>Manish AI</div>
        <div style={{ fontSize: 76, marginTop: 24, lineHeight: 1.15 }}>Stop losing customers on WhatsApp.</div>
        <div style={{ fontSize: 32, marginTop: 36, color: "#D1D5DB" }}>Replies in Hindi, English and Hinglish, 24 x 7</div>
      </div>
    ),
    size
  );
}
