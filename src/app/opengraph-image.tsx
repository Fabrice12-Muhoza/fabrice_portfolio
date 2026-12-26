import { ImageResponse } from "next/og";
import { site } from "@/content/site";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Fabrice MUHOZA: Engineering Secure Digital Futures";
export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#05070f", color: "#e8eefc" }}>
      <div style={{ fontSize: 34, color: "#38d9ff" }}>{site.name}</div>
      <div style={{ fontSize: 76, marginTop: 20 }}>{site.headline}</div>
      <div style={{ fontSize: 28, marginTop: 30, color: "#9aa8c7" }}>{site.title}</div>
    </div>, size);
}
