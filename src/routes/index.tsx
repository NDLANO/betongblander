import { createFileRoute } from "@tanstack/react-router";
import { Button, Heading, MessageBox, PageContainer, Text } from "@ndla/primitives";
import { CheckboxCircleFill, ErrorWarningFill, ResetLeft, PlayFill, StarFill } from "@ndla/icons";
import { useEffect, useState } from "react";
import {
  BUCKET_L,
  MEASURE_L,
  SACK_KG,
  RECIPE_PER_M3,
  aggregateKg,
  aggregateVolume,
  cementVolume,
  classify,
  randomStartWater,
  sackWord,
  sandKg,
  stoneKg,
  streakWord,
  vcRatio,
  type MixResult,
} from "@/lib/mix";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Blandeøving – treff v/c-tallet" },
      {
        name: "description",
        content:
          "Bland vann og sement i blandekaret og prøv å treffe et v/c-tall mellom 0,4 og 0,7.",
      },
      { property: "og:title", content: "Blandeøving – treff v/c-tallet" },
      {
        property: "og:description",
        content: "Bland vann og sement og se om betongen blir tørr, ok eller rennende.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MixTrainer,
});

type Phase = "fill" | "mixing" | "done";
const fmt = (n: number) => n.toFixed(2).replace(".", ",");

const FEEDBACK: Record<MixResult, { title: string; text: string; variant: "success" | "warning" }> =
  {
    dry: {
      title: "Ikke optimal blanding",
      text: "For lite vann: ikke all sementen blir utnyttet, fordi den ikke har nok vann å reagere med.",
      variant: "warning",
    },
    ok: {
      title: "Ok blanding",
      text: "Godt jobba! v/c-tallet ligger mellom 0,4 og 0,7.",
      variant: "success",
    },
    wet: {
      title: "Ikke optimalt",
      text: "Redusert betongkvalitet, men betongen blir lettere å jobbe med fordi den blir mer flytende.",
      variant: "warning",
    },
  };

function MixTrainer() {
  const [water, setWater] = useState(0);
  const [cement, setCement] = useState(0);
  const [phase, setPhase] = useState<Phase>("fill");
  const [drops, setDrops] = useState(0);
  const [streak, setStreak] = useState(0);
  const [startWater, setStartWater] = useState(0);

  useEffect(() => {
    const w = randomStartWater();
    setWater(w);
    setStartWater(w);
  }, []);

  const vc = vcRatio(water, cement);
  const result = classify(vc);
  const aggregate = aggregateVolume(cement);

  useEffect(() => {
    if (phase !== "mixing") return;
    const t = setTimeout(() => {
      setPhase("done");
      setStreak((s) => (result === "ok" ? s + 1 : 0));
    }, 2200);
    return () => clearTimeout(t);
  }, [phase, water, cement, result]);

  const add = (w: number, c: number) => {
    setWater((v) => Math.min(v + w, 60));
    setCement((v) => Math.min(v + c, 100));
    setDrops((d) => d + 1);
  };
  const reset = () => {
    const w = randomStartWater();
    setWater(w);
    setStartWater(w);
    setCement(0);
    setPhase("fill");
    setDrops((d) => d + 1);
  };
  const locked = phase !== "fill";
  const pin = Math.min(vc, 1) * 100;

  return (
    <div className="app">
      <PageContainer>
        <main>
          <div className="header">
            <div>
              <Heading asChild textStyle="heading.large">
                <h1 className="title">Blandeøving: Treff v/c-tallet</h1>
              </Heading>
              <Text className="lead">
                Fyll på med vann og sement i blandekaret og prøv å lage rett blanding! Det er
                allerede tilsatt litt vann.
              </Text>
              <div className="formula">
                <span>v/c =</span>
                <span className="formula__water">vann (kg)</span>
                <span>/</span>
                <span>sement (kg)</span>
              </div>
            </div>
            <span className="streak" role="status">
              <StarFill aria-hidden /> {streak} {streakWord(streak)} på rad
            </span>
          </div>

          <div className="layout">
            <section className="panel">
              <h2>1. Fyll blandekaret</h2>
              <div className="tools">
                <button className="tool" disabled={locked} onClick={() => add(BUCKET_L, 0)}>
                  <BucketArt />
                  <strong>Bøtte med vann</strong>
                  <small>+10 liter</small>
                </button>
                <button className="tool" disabled={locked} onClick={() => add(MEASURE_L, 0)}>
                  <MeasureArt />
                  <strong>Litermål med vann</strong>
                  <small>+1 liter</small>
                </button>
                <button className="tool" disabled={locked} onClick={() => add(0, SACK_KG)}>
                  <SackArt />
                  <strong>Sekk med sement</strong>
                  <small>+20 kg</small>
                </button>
              </div>

              <div className="tally">
                <div className="tally__item tally__item--water">
                  <span>Vann</span>
                  <b>{water} L</b> <small>= {water} kg</small>
                </div>
                <div className="tally__item">
                  <span>Sement</span>
                  <b>{cement} kg</b>{" "}
                  <small>
                    {cement / SACK_KG} {sackWord(cement / SACK_KG)}
                  </small>
                </div>
                <div className="tally__item tally__item--aggregate">
                  <span>Tilslag (stein og sand)</span>
                  <b>{Math.round(aggregateKg(cement))} kg</b>{" "}
                  <small>
                    {sandKg(cement)} kg sand + {stoneKg(cement)} kg stein.{" "}
                  </small>
                  <small>tilsettes når du blander</small>
                </div>
              </div>

              <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
                Vann: {water} liter, tilsvarer {water} kilogram. Sement: {cement} kilogram. Tilslag:{" "}
                {Math.round(aggregateKg(cement))} kilogram, fordelt på {sandKg(cement)} kilogram
                sand og {stoneKg(cement)} kilogram stein, tilsettes når du blander.
              </div>

              <Text className="start-hint">
                Grunnoppskrift for 1 m³ betong: {RECIPE_PER_M3.sandKg} kg sand,{" "}
                {RECIPE_PER_M3.stoneKg} kg stein, {RECIPE_PER_M3.cementKg} kg sement og{" "}
                {RECIPE_PER_M3.waterL} liter vann (v/c = 0,5). Sand og stein skaleres etter
                sementmengden: én sekk på 20 kg gir 45 kg sand og 45 kg stein. Vannmengden du
                velger, endrer v/c-tallet, ikke mengden tilslag.
              </Text>

              <div className="vc">
                {phase === "done" && cement > 0 && (
                  <>
                    <span>
                      v/c = {water} / {cement} = <strong>{fmt(vc)}</strong>
                    </span>
                    <div className="meter" aria-hidden="true">
                      <div className="meter__pin" style={{ left: `${pin}%` }} />
                    </div>
                    <div className="meter__scale">
                      <span>0</span>
                      <span>0,4</span>
                      <span>0,7</span>
                      <span>1,0</span>
                    </div>
                  </>
                )}
              </div>

              <div className="actions">
                <Button
                  disabled={locked || water === 0 || cement === 0}
                  onClick={() => setPhase("mixing")}
                >
                  <PlayFill /> Bland!
                </Button>
                <Button variant="secondary" onClick={reset}>
                  <ResetLeft /> {phase === "done" ? "Prøv igjen" : "Tøm karet"}
                </Button>
              </div>
            </section>

            <section className="panel">
              <h2>2. Se resultatet</h2>
              <div className="stage">
                <Tub
                  water={water}
                  cement={cement}
                  aggregate={aggregate}
                  phase={phase}
                  result={result}
                  dropKey={drops}
                />
              </div>
              {phase === "fill" && water === startWater && cement === 0 && (
                <Text className="start-hint">
                  Karet inneholder <strong>{startWater} liter vann</strong> fra før.
                </Text>
              )}
              <div role="status" aria-live="polite" aria-atomic="true">
                {phase === "mixing" && <Text className="feedback">Blander …</Text>}
                {phase === "done" && (
                  <MessageBox variant={FEEDBACK[result].variant} className="feedback pop">
                    <div>
                      <div className="feedback__title">
                        {result === "ok" ? (
                          <CheckboxCircleFill aria-hidden />
                        ) : (
                          <ErrorWarningFill aria-hidden />
                        )}
                        {FEEDBACK[result].title} (v/c {fmt(vc)})
                      </div>
                      <p>{FEEDBACK[result].text}</p>
                    </div>
                  </MessageBox>
                )}
              </div>
            </section>
          </div>
        </main>
      </PageContainer>
    </div>
  );
}

const C = {
  water: "var(--colors-blue-500)",
  waterLight: "var(--colors-blue-200)",
  cement: "var(--colors-grey-500)",
  cementLight: "var(--colors-grey-300)",
  dark: "var(--colors-grey-700)",
  tub: "var(--colors-grey-800)",
  wet: "var(--colors-grey-400)",
  shine: "var(--colors-grey-100)",
  wood: "var(--colors-grey-500)",
  sand: "var(--colors-grey-300)",
  stone: "var(--colors-grey-600)",
};

// Illustrert løst volum: maks vann (60 L) + sement (32 L) + tilslag (450 / 1,6 L) = 373,25 L.
const TUB_CAPACITY_L = 400;

function Tub({
  water,
  cement,
  aggregate,
  phase,
  result,
  dropKey,
}: {
  water: number;
  cement: number;
  aggregate: number;
  phase: Phase;
  result: MixResult;
  dropKey: number;
}) {
  // fill height from total volume (cement ~0.32 L/kg).
  // Kubisk skala gjør små mengder tydelige; kartegningen er ikke en måling av ferdig betongvolum.
  const vol = water + cementVolume(cement);
  const h = Math.cbrt(Math.min(vol / TUB_CAPACITY_L, 1)) * 110;
  const top = 250 - h;
  const waterH = vol ? (water / vol) * h : 0;
  // Legg til tilslagets illustrerte løse volum.
  const totalH = Math.cbrt(Math.min((vol + aggregate) / TUB_CAPACITY_L, 1)) * 110;
  const totalTop = 250 - totalH;
  const aggH = totalH - h;
  const layerTop = totalTop + (phase === "done" && result === "dry" ? 15 : 0);

  return (
    <svg className="tub" viewBox="0 0 400 300" role="img" aria-label="Blandekar">
      <defs>
        <clipPath id="tub-inside">
          <path d="M70 130 L330 130 L305 250 L95 250 Z" />
        </clipPath>
      </defs>

      <g clipPath="url(#tub-inside)">
        {phase === "fill" && (
          <g key={dropKey} className="drop-in">
            <rect x="60" y={top} width="280" height={h - waterH} fill={C.cement} />
            <rect
              x="60"
              y={top + (h - waterH)}
              width="280"
              height={waterH}
              fill={C.water}
              opacity=".85"
            />
            {cement > 0 && (
              <path d={`M60 ${top} q70 -14 140 0 t140 0 v6 h-280z`} fill={C.cementLight} />
            )}
          </g>
        )}
        {(phase === "mixing" || (phase === "done" && result !== "wet")) && (
          <g key={phase} className={phase === "mixing" ? "slosh" : "pop"}>
            <rect x="60" y={layerTop} width="280" height={h} fill={C.cement} />
            <AggregateLayer y={layerTop + h} h={aggH} />
            {phase === "mixing" && (
              <g className="swirl">
                <path
                  d="M200 195 m-70 0 a70 22 0 1 0 140 0"
                  stroke={C.cementLight}
                  strokeWidth="6"
                  fill="none"
                />
                <path
                  d="M200 195 m-40 0 a40 12 0 1 1 80 0"
                  stroke={C.dark}
                  strokeWidth="5"
                  fill="none"
                />
              </g>
            )}
            {phase === "done" && result === "ok" && (
              <ellipse
                className="shine"
                cx="170"
                cy={totalTop + 10}
                rx="70"
                ry="5"
                fill={C.shine}
                opacity=".5"
              />
            )}
            {phase === "done" &&
              result === "dry" &&
              (
                [
                  [100, 0],
                  [150, -8],
                  [205, 2],
                  [255, -6],
                  [295, 4],
                  [130, 18],
                  [235, 16],
                ] as [number, number][]
              ).map(([x, dy], i) => (
                <g key={i} className="lump" style={{ animationDelay: `${i * 0.15}s` }}>
                  <path
                    d={`M${x - 18} ${totalTop + 20 + dy} q4 -22 20 -20 q18 -2 18 20 z`}
                    fill={C.cementLight}
                    stroke={C.dark}
                    strokeWidth="2"
                  />
                  <circle cx={x - 4} cy={totalTop + 10 + dy} r="2" fill={C.dark} />
                  <circle cx={x + 6} cy={totalTop + 14 + dy} r="1.5" fill={C.dark} />
                </g>
              ))}
          </g>
        )}
        {phase === "done" && result === "wet" && (
          <g className="pop">
            <rect x="60" y={totalTop} width="280" height={totalH} fill={C.wet} />
            {[140, 210, 270].map((x, i) => (
              <ellipse
                key={x}
                className="ripple"
                style={{ animationDelay: `${i * 0.6}s` }}
                cx={x}
                cy={totalTop + 12}
                rx="30"
                ry="6"
                fill="none"
                stroke={C.waterLight}
                strokeWidth="3"
              />
            ))}
          </g>
        )}
      </g>

      {/* tub */}
      <path
        d="M70 130 L330 130 L305 250 L95 250 Z"
        fill="none"
        stroke={C.tub}
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <rect x="58" y="122" width="284" height="12" rx="6" fill={C.tub} />

      {phase === "mixing" && (
        <g className="stirrer">
          <rect x="189" y="20" width="22" height="105" rx="9" fill={C.wood} />
          <path
            d="M200 122 q-24 9 0 18 q24 9 0 18 q-24 9 0 18 q24 9 0 18 q-24 9 0 18 q24 9 0 18"
            fill="none"
            stroke={C.dark}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M200 128 q-15 7 0 13 q15 7 0 13 q-15 7 0 13 q15 7 0 13 q-15 7 0 13 q15 7 0 13 q-15 7 0 13 q15 7 0 13"
            fill="none"
            stroke={C.cementLight}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      )}
      {phase === "fill" && vol === 0 && (
        <text x="200" y="205" textAnchor="middle" fill={C.dark} fontSize="16">
          Tomt kar – start å fylle!
        </text>
      )}
    </svg>
  );
}

// Faste steinposisjonar (x, brøkdel av laghøgda, radius) for teiknestil utan tilfeldigheit ved kvar rendering.
const PEBBLES: [number, number, number][] = [
  [85, 0.25, 7],
  [115, 0.6, 5],
  [145, 0.35, 8],
  [175, 0.75, 5],
  [205, 0.3, 6],
  [235, 0.65, 8],
  [265, 0.4, 5],
  [295, 0.7, 7],
  [315, 0.3, 5],
  [100, 0.85, 6],
  [250, 0.9, 5],
];

function AggregateLayer({ y, h }: { y: number; h: number }) {
  if (h <= 0) return null;
  return (
    <g>
      <rect x="60" y={y} width="280" height={h} fill={C.sand} />
      <path d={`M60 ${y} q70 -8 140 0 t140 0 v5 h-280z`} fill={C.wood} opacity=".4" />
      {PEBBLES.filter(([, fy, r]) => y + fy * h + r < 250).map(([x, fy, r], i) => (
        <ellipse
          key={i}
          cx={x}
          cy={y + fy * h}
          rx={r}
          ry={r * 0.7}
          fill={C.stone}
          stroke={C.dark}
          strokeWidth="1.5"
        />
      ))}
    </g>
  );
}

function BucketArt() {
  return (
    <svg className="art" viewBox="0 0 64 64" aria-hidden>
      <path d="M14 18 a18 14 0 0 1 36 0" fill="none" stroke={C.dark} strokeWidth="3" />
      <path
        d="M12 20 h40 l-5 36 h-30 z"
        fill={C.cementLight}
        stroke={C.dark}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M14 26 h36 l-1 6 h-34 z" fill={C.water} />
      <text x="32" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.dark}>
        10 L
      </text>
    </svg>
  );
}
function MeasureArt() {
  return (
    <svg className="art" viewBox="0 0 64 64" aria-hidden>
      <path
        d="M18 12 h26 v42 a4 4 0 0 1 -4 4 h-18 a4 4 0 0 1 -4 -4 z"
        fill={C.shine}
        stroke={C.dark}
        strokeWidth="3"
      />
      <path d="M44 20 h8 v16 h-8" fill="none" stroke={C.dark} strokeWidth="3" />
      <rect x="20" y="30" width="22" height="24" fill={C.water} opacity=".85" />
      <path d="M18 22 h6 M18 30 h8 M18 38 h6 M18 46 h8" stroke={C.dark} strokeWidth="2" />
      <text x="34" y="48" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.shine}>
        1 L
      </text>
    </svg>
  );
}
function SackArt() {
  return (
    <svg className="art" viewBox="0 0 64 64" aria-hidden>
      <path
        d="M14 14 q18 -8 36 0 l4 40 q-22 8 -44 0 z"
        fill={C.cementLight}
        stroke={C.dark}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M16 14 l-2 -6 M48 14 l2 -6" stroke={C.dark} strokeWidth="3" />
      <text x="32" y="34" textAnchor="middle" fontSize="8" fontWeight="700" fill={C.dark}>
        SEMENT
      </text>
      <text x="32" y="47" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.dark}>
        20 kg
      </text>
    </svg>
  );
}
