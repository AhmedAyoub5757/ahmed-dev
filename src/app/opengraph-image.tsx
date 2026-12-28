import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Ahmed Ayoub — Full-Stack & Frontend Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const logoBuffer = await readFile(join(process.cwd(), "public/logo.png"));
const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "58px 68px",
          backgroundColor: "#0a0e1a",
          backgroundImage:
            "radial-gradient(ellipse 60% 60% at 88% 18%, rgba(16, 44, 119, 0.72), transparent 72%), radial-gradient(ellipse 46% 48% at 12% 96%, rgba(200, 116, 58, 0.34), transparent 70%)",
          color: "#f7f6f2",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(247, 246, 242, 0.16)",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "54px",
                height: "54px",
                borderRadius: "999px",
                backgroundColor: "#f7f6f2",
                overflow: "hidden",
              }}
            >
              <img
                src={logoSrc}
                width={38}
                height={38}
                alt="AA"
                style={{ objectFit: "contain" }}
              />
            </div>
            <span
              style={{
                fontSize: "20px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(247, 246, 242, 0.78)",
              }}
            >
              Portfolio
            </span>
          </div>

          <span
            style={{
              fontSize: "18px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#c8743a",
            }}
          >
            Engineering · Motion · Systems
          </span>
        </div>

        {/* Center headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
          }}
        >
          <span
            style={{
              fontSize: "92px",
              fontWeight: 600,
              lineHeight: 0.94,
              letterSpacing: "-0.045em",
              color: "#f7f6f2",
            }}
          >
            Ahmed Ayoub
          </span>
          <span
            style={{
              fontSize: "30px",
              lineHeight: 1.35,
              color: "rgba(247, 246, 242, 0.66)",
            }}
          >
            Full-stack platforms, considered interfaces, and motion built to hold up.
          </span>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(247, 246, 242, 0.16)",
            paddingTop: "22px",
            fontSize: "18px",
            color: "rgba(247, 246, 242, 0.55)",
          }}
        >
          <span>ahmed42.dev@gmail.com</span>
          <span>github.com/AhmedAyoub5757</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
