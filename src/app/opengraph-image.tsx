import { ImageResponse } from "next/og";
import { profile } from "../content";

export const alt = `${profile.name}, ${profile.headline}`;
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        position: "relative",
        backgroundColor: "#15130F",
        backgroundImage:
          "radial-gradient(circle at 82% 45%, rgba(217,72,43,0.22), transparent 34%), linear-gradient(rgba(239,232,218,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(239,232,218,0.035) 1px, transparent 1px)",
        backgroundSize: "auto, 32px 32px, 32px 32px",
      }}
    >
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "center",
          padding: "88px",
          position: "relative",
        }}
      >
        <div
          style={{
            width: "80px",
            height: "6px",
            marginBottom: "36px",
            backgroundColor: "#D9482B",
          }}
        />
        <div
          style={{
            color: "#EFE8DA",
            fontFamily: "Arial",
            fontSize: "86px",
            fontWeight: 700,
            letterSpacing: "-4px",
            lineHeight: 1,
          }}
        >
          {profile.name}
        </div>
        <div
          style={{
            maxWidth: "900px",
            marginTop: "28px",
            color: "#9A9385",
            fontFamily: "Arial",
            fontSize: "38px",
            lineHeight: 1.25,
          }}
        >
          {profile.headline}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          width: "12px",
          height: "140px",
          right: "72px",
          bottom: "72px",
          backgroundColor: "#D9482B",
        }}
      />
    </div>,
    size
  );
}
