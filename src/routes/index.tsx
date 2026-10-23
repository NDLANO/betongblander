import { createFileRoute } from "@tanstack/react-router";
import { Button, Heading, MessageBox, PageContainer, Text } from "@ndla/primitives";
import { CheckboxCircleFill, ErrorWarningFill, ResetLeft, PlayFill } from "@ndla/icons";
import { useEffect, useState } from "react";
import unmixedUrl from "@/assets/concrete-unmixed.jpg";
import mixedUrl from "@/assets/concrete-mixed.jpg";
import { BUCKET_L, MEASURE_L, SACK_KG, classify, randomStartWater, vcRatio, type MixResult } from "@/lib/mix";

export const Route = createFileRoute("/")({
  loader: () => ({ startWater: randomStartWater() }),
  head: () => ({
    meta: [
      { title: "Blandeøving – treff v/c-tallet" },
      { name: "description", content: "Bland vann og sement i blandekaret og prøv å treffe et v/c-tall mellom 0,4 og 0,7." },
      { property: "og:title", content: "Blandeøving – treff v/c-tallet" },
      { property: "og:description", content: "Bland vann og sement og se om betongen blir tørr, ok eller rennende." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MixTrainer,
});

type Phase = "fill" | "mixing" | "done";
const fmt = (n: number) => n.toFixed(2).replace(".", ",");

const FEEDBACK: Record<MixResult, { title: string; text: string; variant: "success" | "warning" }> = {
  dry: {
    title: "Ikke optimal blanding",
    text: "For lite vann: ikke all sementen blir utnyttet, fordi den ikke har nok vann å reagere med. Se klumpene som ligger igjen!",
    variant: "warning",
  },
  ok: { title: "Ok blanding", text: "Godt jobba! v/c-tallet ligger mellom 0,4 og 0,7.", variant: "success" },
  wet: {
    title: "Ikke optimalt",
    text: "Redusert betongkvalitet, men betongen blir lettere å jobbe med fordi den blir mer flytende.",
    variant: "warning",
  },
};

function MixTrainer() {
  const { startWater } = Route.useLoaderData();
  const [water, setWater] = useState(startWater);
  const [cement, setCement] = useState(0);
  const [phase, setPhase] = useState<Phase>("fill");
  const [drops, setDrops] = useState(0);

  const vc = vcRatio(water, cement);
  const result = classify(vc);

  useEffect(() => {
    if (phase !== "mixing") return;
    const t = setTimeout(() => {
      setPhase("done");
    }, 2200);
    return () => clearTimeout(t);
  }, [phase, water, cement]);

  const MAX_WATER = 40;
  const MAX_CEMENT = 40;
  const add = (w: number, c: number) => {
    setWater((v) => Math.min(v + w, MAX_WATER));
    setCement((v) => Math.min(v + c, MAX_CEMENT));
    setDrops((d) => d + 1);
  };
  const waterFull = water >= MAX_WATER;
  const cementFull = cement >= MAX_CEMENT;
  const reset = () => { setWater(0); setCement(0); setPhase("fill"); setDrops((d) => d + 1); };
  const locked = phase !== "fill";
  const pin = Math.min(vc, 1) * 100;

  return (
    <main className="app">
      <PageContainer>
        <div className="header">
          <div>
            <p className="eyebrow">Blandeøving</p>
            <Heading asChild textStyle="heading.large"><h1 className="title">Treff v/c-tallet</h1></Heading>
            <Text className="lead">Hell vann og sement i blandekaret, bland, og prøv å lage rett tykkelse!</Text>
            <div className="formula"><span>v/c =</span><span className="formula__water">vann (kg)</span><span>/</span><span>sement (kg)</span></div>
          </div>
        </div>

        <div className="layout">
          <section className="panel">
            <h2>1. Fyll blandekaret</h2>
            <div className="tools">
              <button className="tool" disabled={locked || waterFull} onClick={() => add(BUCKET_L, 0)} title={waterFull ? "Karet er fullt" : undefined}>
                <BucketArt /><strong>Bøtte vann</strong><small>+10 liter</small>
              </button>
              <button className="tool" disabled={locked || waterFull} onClick={() => add(MEASURE_L, 0)} title={waterFull ? "Karet er fullt" : undefined}>
                <MeasureArt /><strong>Litermål</strong><small>+1 liter</small>
              </button>
              <button className="tool" disabled={locked || cementFull} onClick={() => add(0, SACK_KG)} title={cementFull ? "Karet er fullt" : undefined}>
                <SackArt /><strong>Sementsekk</strong><small>+20 kg</small>
              </button>
              {(waterFull || cementFull) && !locked && (
                <p className="full-note">Karet er fullt – {waterFull && cementFull ? "kan ikke ta mer" : waterFull ? "kan ikke ta mer vann" : "kan ikke ta mer sement"}</p>
              )}
            </div>

            <div className="tally" aria-live="polite">
              <div className="tally__item tally__item--water"><span>Vann</span><b>{water} L</b> <small>= {water} kg</small></div>
              <div className="tally__item"><span>Sement</span><b>{cement} kg</b> <small>{cement / SACK_KG} sekk</small></div>
            </div>

            <div className="vc">
              {phase === "done" && cement > 0 && <span>v/c = {water} / {cement} = <strong>{fmt(vc)}</strong></span>}
              {phase === "done" && cement > 0 && (
                <>
                  <div className="meter"><div className="meter__pin" style={{ left: `${pin}%` }} /></div>
                  <div className="meter__scale"><span>0</span><span>0,4</span><span>0,7</span><span>1,0</span></div>
                </>
              )}
            </div>

            <div className="actions">
              <Button disabled={locked || water === 0 || cement === 0} onClick={() => setPhase("mixing")}>
                <PlayFill /> Bland!
              </Button>
              <Button variant="secondary" onClick={reset}><ResetLeft /> {phase === "done" ? "Prøv igjen" : "Tøm karet"}</Button>
            </div>
          </section>

          <section className="panel">
            <h2>2. Se resultatet</h2>
            <div className="stage">
              <Tub water={water} cement={cement} phase={phase} result={result} dropKey={drops} />
            </div>
            {phase === "mixing" && <Text className="feedback">Blander …</Text>}
            {phase === "done" && (
              <MessageBox variant={FEEDBACK[result].variant} className="feedback pop" aria-live="polite">
                <div>
                  <div className="feedback__title">
                    {result === "ok" ? <CheckboxCircleFill /> : <ErrorWarningFill />}
                    {FEEDBACK[result].title} (v/c {fmt(vc)})
                  </div>
                  <p>{FEEDBACK[result].text}</p>
                </div>
              </MessageBox>
            )}
          </section>
        </div>
      </PageContainer>
    </main>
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
  wood: "var(--colors-yellow-700)",
};

function Tub({ water, cement, phase, result, dropKey }: { water: number; cement: number; phase: Phase; result: MixResult; dropKey: number }) {
  // fill height from total volume (cement ~0.32 L/kg)
  const vol = water + cement * 0.32;
  const h = Math.min(vol / 35, 1) * 110;
  const top = 250 - h;

  return (
    <svg className="tub" viewBox="0 0 400 300" role="img" aria-label="Blandekar">
      <defs>
        <clipPath id="tub-inside"><path d="M70 130 L330 130 L305 250 L95 250 Z" /></clipPath>
      </defs>

      {phase === "done" && result === "wet" && (
        <g>
          <path className="spill" d="M325 150 q20 60 10 120 h50 q-20 -30 -40 -120 z" fill={C.wet} opacity=".85" />
          <ellipse className="spill" cx="200" cy="285" rx="190" ry="12" fill={C.wet} opacity=".7" />
        </g>
      )}

      <g clipPath="url(#tub-inside)">
        {phase === "fill" && (
          <g key={dropKey} className="drop-in">
            <image href={unmixedUrl} x="50" y={top} width="300" height={Math.max(h, 1)} preserveAspectRatio="xMidYMid slice" />
            {cement > 0 && <path d={`M60 ${top} q70 -14 140 0 t140 0 v6 h-280z`} fill={C.cementLight} opacity=".35" />}
          </g>
        )}
        {phase === "mixing" && (
          <g className="slosh">
            <image href={mixedUrl} x="45" y={top - 8} width="310" height={h + 8} preserveAspectRatio="xMidYMid slice" className="slosh__a" />
            <image href={mixedUrl} x="45" y={top - 8} width="310" height={h + 8} preserveAspectRatio="xMidYMid slice" opacity=".5" className="slosh__b" />
            <path className="slosh__wave" d={`M60 ${top + 6} q35 -8 70 0 t70 0 t70 0 t70 0 v6 h-280z`} fill={C.waterLight} opacity=".25" />
          </g>
        )}
        {phase === "done" && result === "ok" && (
          <g className="pop">
            <image href={mixedUrl} x="60" y={top} width="280" height={Math.max(h, 1)} preserveAspectRatio="xMidYMid slice" />
            <ellipse className="shine" cx="170" cy={top + 10} rx="70" ry="5" fill={C.shine} opacity=".5" />
          </g>
        )}
        {phase === "done" && result === "dry" && (
          <g className="pop">
            <image href={unmixedUrl} x="60" y={top + 15} width="280" height={Math.max(h, 1)} preserveAspectRatio="xMidYMid slice" />
            {([[100, 0], [150, -8], [205, 2], [255, -6], [295, 4], [130, 18], [235, 16]] as [number, number][]).map(([x, dy], i) => (
              <g key={i} className="lump" style={{ animationDelay: `${i * 0.15}s` }}>
                <path d={`M${x - 18} ${top + 20 + dy} q4 -22 20 -20 q18 -2 18 20 z`} fill={C.cementLight} stroke={C.dark} strokeWidth="2" />
                <circle cx={x - 4} cy={top + 10 + dy} r="2" fill={C.dark} />
                <circle cx={x + 6} cy={top + 14 + dy} r="1.5" fill={C.dark} />
              </g>
            ))}
          </g>
        )}
        {phase === "done" && result === "wet" && (
          <g className="pop">
            <image href={mixedUrl} x="60" y="128" width="280" height="130" preserveAspectRatio="xMidYMid slice" />
            {[140, 210, 270].map((x, i) => (
              <ellipse key={x} className="ripple" style={{ animationDelay: `${i * 0.6}s` }} cx={x} cy="140" rx="30" ry="6" fill="none" stroke={C.waterLight} strokeWidth="3" />
            ))}
          </g>
        )}
      </g>

      {/* tub */}
      <path d="M70 130 L330 130 L305 250 L95 250 Z" fill="none" stroke={C.tub} strokeWidth="8" strokeLinejoin="round" />
      <rect x="58" y="122" width="284" height="12" rx="6" fill={C.tub} />

      {phase === "mixing" && (
        <g className="stirrer">
          <rect x="194" y="20" width="12" height="160" rx="6" fill={C.wood} />
          <rect x="178" y="170" width="44" height="22" rx="6" fill={C.dark} />
        </g>
      )}
      {phase === "fill" && vol === 0 && (
        <text x="200" y="205" textAnchor="middle" fill={C.dark} fontSize="16">Tomt kar – start å fylle!</text>
      )}
    </svg>
  );
}

function BucketArt() {
  return (
    <svg className="art" viewBox="0 0 64 64" aria-hidden>
      <path d="M14 18 a18 14 0 0 1 36 0" fill="none" stroke={C.dark} strokeWidth="3" />
      <path d="M12 20 h40 l-5 36 h-30 z" fill={C.cementLight} stroke={C.dark} strokeWidth="3" strokeLinejoin="round" />
      <path d="M14 26 h36 l-1 6 h-34 z" fill={C.water} />
      <text x="32" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.dark}>10 L</text>
    </svg>
  );
}
function MeasureArt() {
  return (
    <svg className="art" viewBox="0 0 64 64" aria-hidden>
      <path d="M18 12 h26 v42 a4 4 0 0 1 -4 4 h-18 a4 4 0 0 1 -4 -4 z" fill={C.shine} stroke={C.dark} strokeWidth="3" />
      <path d="M44 20 h8 v16 h-8" fill="none" stroke={C.dark} strokeWidth="3" />
      <rect x="20" y="30" width="22" height="24" fill={C.water} opacity=".85" />
      <path d="M18 22 h6 M18 30 h8 M18 38 h6 M18 46 h8" stroke={C.dark} strokeWidth="2" />
      <text x="34" y="48" textAnchor="middle" fontSize="10" fontWeight="700" fill={C.shine}>1 L</text>
    </svg>
  );
}
function SackArt() {
  return (
    <svg className="art" viewBox="0 0 64 64" aria-hidden>
      <path d="M14 14 q18 -8 36 0 l4 40 q-22 8 -44 0 z" fill={C.cementLight} stroke={C.dark} strokeWidth="3" strokeLinejoin="round" />
      <path d="M16 14 l-2 -6 M48 14 l2 -6" stroke={C.dark} strokeWidth="3" />
      <text x="32" y="34" textAnchor="middle" fontSize="8" fontWeight="700" fill={C.dark}>SEMENT</text>
      <text x="32" y="47" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.dark}>20 kg</text>
    </svg>
  );
}
