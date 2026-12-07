import { ImageResponse } from "next/og";
import { getAllDogs, getDogBySlug } from "@/data/dogs";
import { formatMxn } from "@/lib/format";
import { OG_COLORS, OG_SIZE, OgPaw } from "@/lib/og";
import { getProgressPercent } from "@/lib/progress";

export const alt = "Apadrina a un lomito en PawNow";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllDogs().map((dog) => ({ slug: dog.slug }));
}

export default async function DogOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dog = getDogBySlug(slug);
  const name = dog?.name ?? "un lomito";
  const goalTitle = dog?.goal.title ?? "";
  const goalAmount = dog ? formatMxn(dog.goal.amountMxn) : "";
  const raised = dog ? formatMxn(dog.raisedMxn) : "";
  const percent = dog ? getProgressPercent(dog.raisedMxn, dog.goal.amountMxn) : 0;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: OG_COLORS.cream,
          color: OG_COLORS.cafe,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <OgPaw size={72} />
          <div style={{ fontSize: 44, fontWeight: 700 }}>PawNow</div>
        </div>

        <div style={{ marginTop: 36, fontSize: 104, fontWeight: 800, lineHeight: 1.05 }}>
          {`Apadrina a ${name}`}
        </div>

        <div style={{ marginTop: 18, fontSize: 40, color: OG_COLORS.cafeSoft }}>
          {`${goalTitle} · ${goalAmount}`}
        </div>

        <div
          style={{
            marginTop: 40,
            display: "flex",
            width: "100%",
            height: 38,
            borderRadius: 19,
            background: OG_COLORS.track,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${percent}%`,
              height: "100%",
              borderRadius: 19,
              background: OG_COLORS.coral,
            }}
          />
        </div>
        <div style={{ marginTop: 14, fontSize: 30, fontWeight: 700 }}>
          {`${raised} llevados · ${percent}% de la meta`}
        </div>
      </div>
    ),
    { ...size },
  );
}
