import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#171916",
      }}
    >
      <div
        style={{
          position: "relative",
          display: "flex",
          width: 21,
          height: 21,
          border: "2px solid #f2f0e9",
          borderRadius: "50%",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 12,
            left: -4,
            width: 25,
            height: 2,
            background: "#f2f0e9",
          }}
        />
      </div>
    </div>,
    size,
  );
}
