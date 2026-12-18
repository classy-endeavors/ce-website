import { ImageResponse } from "next/og";
import { OG_HEIGHT, OG_WIDTH } from "@/lib/seo-metadata";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B1F24",
          color: "#F8FAFC",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, color: "#5EEAD4" }}>
          CLASSY ENDEAVORS
        </div>
        <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.05, maxWidth: 980 }}>
          Software, cloud, and AI for growing businesses
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#CBD5E1" }}>classyendeavors.com</div>
      </div>
    ),
    { width: OG_WIDTH, height: OG_HEIGHT },
  );
}
