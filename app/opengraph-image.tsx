import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — ${profile.roles}`;
export default function OG() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0A0B0F", color: "#EDEFF5" }}>
      <div style={{ fontSize: 84 }}>{profile.name}</div>
      <div style={{ fontSize: 34, color: "#8B7CF6", marginTop: 24 }}>{profile.roles}</div>
    </div>, size);
}
