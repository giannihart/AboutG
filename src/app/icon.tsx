import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

const plusJakartaBold = await readFile(
  join(process.cwd(), "src/fonts/PlusJakartaSans-Bold.ttf")
);

export default async function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1c1c1c",
          color: "#ffffff",
          fontFamily: "Plus Jakarta Sans",
          fontWeight: 700,
          fontSize: 470,
          lineHeight: 1,
          paddingBottom: 34,
        }}
      >
        G
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Plus Jakarta Sans",
          data: plusJakartaBold,
          weight: 700,
          style: "normal",
        },
      ],
    }
  );
}
