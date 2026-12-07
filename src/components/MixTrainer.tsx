import {
  Button,
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
  Heading,
  MessageBox,
  PageContainer,
  Text,
} from "@ndla/primitives";
import { CheckboxCircleFill, ErrorWarningFill, ResetLeft, PlayFill, StarFill } from "@ndla/icons";
import { useEffect, useRef, useState } from "react";
import {
  BUCKET_L,
  MAX_CEMENT_KG,
  MAX_WATER_L,
  MEASURE_L,
  SACK_KG,
  aggregateKg,
  aggregateVolume,
  classify,
  randomStartWater,
  sackWord,
  streakWord,
  vcRatio,
} from "@/lib/mix";
import { getCopy, type Locale } from "@/lib/i18n";
import { MathText } from "@/lib/math-text";
import {
  formatCementFillAnnouncement,
  formatToolAriaLabel,
  formatTubEmptiedAnnouncement,
  formatWaterFillAnnouncement,
  useLiveAnnouncement,
} from "@/lib/use-ingredient-announcement";
import { BucketArt, MeasureArt, SackArt, Tub, type Phase } from "./MixArt";

const fmt = (n: number) => n.toFixed(2).replace(".", ",");

export function MixTrainer({ locale }: { locale: Locale }) {
  const t = getCopy(locale);

  const [water, setWater] = useState(0);
  const [cement, setCement] = useState(0);
  const [phase, setPhase] = useState<Phase>("fill");
  const [drops, setDrops] = useState(0);
  const [streak, setStreak] = useState(0);
  const [startWater, setStartWater] = useState(0);
  const lastToolButtonRef = useRef<HTMLButtonElement | null>(null);
  const fillHeadingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const w = randomStartWater();
    setWater(w);
    setStartWater(w);
  }, []);

  const vc = vcRatio(water, cement);
  const result = classify(vc);
  const aggregate = aggregateVolume(cement);
  const { announcement: fillAnnouncement, announce } = useLiveAnnouncement();
  const feedback = t.result.feedback[result];
  const hasFilled = water !== startWater || cement > 0;

  useEffect(() => {
    if (phase !== "mixing") return;
    const timer = setTimeout(() => {
      setPhase("done");
      setStreak((s) => (result === "ok" ? s + 1 : 0));
    }, 2200);
    return () => clearTimeout(timer);
  }, [phase, result]);

  // Hold fokus på valgt boks etter at start-hintet fjernes fra DOM ved første påfyll.
  useEffect(() => {
    const button = lastToolButtonRef.current;
    if (!button || phase !== "fill") return;
    if (document.activeElement !== button) {
      button.focus({ preventScroll: true });
    }
  }, [drops, phase]);

  const recordFill = (button: HTMLButtonElement, message: string) => {
    lastToolButtonRef.current = button;
    if (document.activeElement !== button) {
      button.focus({ preventScroll: true });
    }
    setDrops((d) => d + 1);
    announce(message);
  };

  const addWater = (amount: number, button: HTMLButtonElement) => {
    const nextWater = Math.min(water + amount, MAX_WATER_L);
    setWater(nextWater);
    recordFill(button, formatWaterFillAnnouncement(nextWater - water, nextWater, locale));
  };

  const addCement = (amount: number, button: HTMLButtonElement) => {
    const nextCement = Math.min(cement + amount, MAX_CEMENT_KG);
    setCement(nextCement);
    recordFill(button, formatCementFillAnnouncement(nextCement - cement, nextCement, locale));
  };

  const reset = () => {
    const w = randomStartWater();
    lastToolButtonRef.current = null;
    setWater(w);
    setStartWater(w);
    setCement(0);
    setPhase("fill");
    setDrops((d) => d + 1);
    announce(formatTubEmptiedAnnouncement(w, locale));
    fillHeadingRef.current?.focus({ preventScroll: true });
  };
  const locked = phase !== "fill";
  const pin = Math.min(vc, 1) * 100;
  const sacks = cement / SACK_KG;
  const streakText = t.result.streak(streak, streakWord(streak));
  const bucketAria = formatToolAriaLabel("bucket", { water, cement, hasFilled, locale });
  const measureAria = formatToolAriaLabel("measure", { water, cement, hasFilled, locale });
  const sackAria = formatToolAriaLabel("sack", { water, cement, hasFilled, locale });

  return (
    <div className="app">
      <div
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        aria-relevant="additions text"
      >
        {fillAnnouncement}
      </div>
      <PageContainer padding="none">
        <main>
          <header>
            <Heading asChild textStyle="heading.large">
              <h1 className="title">
                <MathText math={t.math}>{t.header.title}</MathText>
              </h1>
            </Heading>
            <Text className="lead">
              <MathText math={t.math}>{t.header.lead}</MathText>
            </Text>
            <div className="formula">
              <span>
                <MathText math={t.math}>{"v/c ="}</MathText>
              </span>
              <span className="formula__water">
                <MathText math={t.math}>{t.header.formulaWater}</MathText>
              </span>
              <span>
                <MathText math={t.math}>{"/"}</MathText>
              </span>
              <span>
                <MathText math={t.math}>{t.header.formulaCement}</MathText>
              </span>
            </div>
          </header>

          <div className="layout">
            <section className="panel">
              <h2 ref={fillHeadingRef} tabIndex={-1}>
                {t.fill.heading}
              </h2>
              {phase === "fill" && !hasFilled && (
                <Text className="start-hint">
                  {t.fill.startHintBefore}
                  <strong>{t.fill.startHintAmount(startWater)}</strong>
                  {t.fill.startHintAfter}
                </Text>
              )}
              <div className="tools">
                <button
                  type="button"
                  className="tool"
                  aria-label={bucketAria}
                  disabled={locked}
                  onClick={(event) => addWater(BUCKET_L, event.currentTarget)}
                >
                  <BucketArt />
                  <strong>{t.fill.bucketLabel}</strong>
                  <small>{t.fill.bucketDelta}</small>
                </button>
                <button
                  type="button"
                  className="tool"
                  aria-label={measureAria}
                  disabled={locked}
                  onClick={(event) => addWater(MEASURE_L, event.currentTarget)}
                >
                  <MeasureArt />
                  <strong>{t.fill.measureLabel}</strong>
                  <small>{t.fill.measureDelta}</small>
                </button>
                <button
                  type="button"
                  className="tool"
                  aria-label={sackAria}
                  disabled={locked}
                  onClick={(event) => addCement(SACK_KG, event.currentTarget)}
                >
                  <SackArt />
                  <strong>{t.fill.sackLabel}</strong>
                  <small>{t.fill.sackDelta}</small>
                </button>
              </div>

              <h2 className="panel__subheading">{t.fill.tallyHeading}</h2>
              <ul className="tally" aria-label={t.fill.ingredientsAriaLabel}>
                <li className="tally__item tally__item--water">
                  <span>{t.fill.waterLabel}</span>
                  <b>
                    <MathText math={t.math}>{`${water} L`}</MathText>
                  </b>{" "}
                  <small>
                    <MathText math={t.math}>{`= ${water} KG`}</MathText>
                  </small>
                </li>
                <li className="tally__item">
                  <span>{t.fill.cementLabel}</span>
                  <b>
                    <MathText math={t.math}>{`${cement} KG`}</MathText>
                  </b>{" "}
                  <small>
                    <MathText math={t.math}>{"= "}</MathText>
                    {sacks} {sackWord(sacks, locale)}
                  </small>
                </li>
                <li className="tally__item tally__item--aggregate">
                  <span>{t.fill.aggregateLabel}</span>
                  <b>
                    <MathText math={t.math}>{`${Math.round(aggregateKg(cement))} KG`}</MathText>
                  </b>
                </li>
              </ul>

              {phase === "done" && cement > 0 && (
                <div className="vc">
                  <span>
                    <MathText math={t.math}>{`v/c = ${water} / ${cement} = `}</MathText>
                    <strong>{fmt(vc)}</strong>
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
                </div>
              )}

              <div className="actions">
                <Button
                  disabled={locked || water === 0 || cement === 0}
                  onClick={() => {
                    lastToolButtonRef.current = null;
                    setPhase("mixing");
                  }}
                >
                  <PlayFill /> {t.fill.mixButton}
                </Button>
                {phase === "done" && (
                  <p className="sr-only" role="status">
                    {streakText}
                  </p>
                )}
                <Button variant="secondary" onClick={reset}>
                  <ResetLeft /> {phase === "done" ? t.fill.retryButton : t.fill.emptyTubButton}
                </Button>
              </div>
            </section>

            <section className="panel">
              <h2>{t.result.heading}</h2>
              <div className="stage">
                <Tub
                  water={water}
                  cement={cement}
                  aggregate={aggregate}
                  phase={phase}
                  result={result}
                  dropKey={drops}
                  ariaLabel={t.result.tubAriaLabel}
                  emptyTubText={t.result.emptyTubText}
                />
              </div>
              <div role="status" aria-live="polite" aria-atomic="true">
                {phase === "mixing" && <Text className="feedback">{t.result.mixingStatus}</Text>}
                {phase === "done" && (
                  <MessageBox variant={feedback.variant} className="feedback pop">
                    <div>
                      <div className="feedback__title">
                        {result === "ok" ? (
                          <CheckboxCircleFill aria-hidden />
                        ) : (
                          <ErrorWarningFill aria-hidden />
                        )}
                        <span>
                          <MathText
                            math={t.math}
                          >{`${feedback.title} (v/c = ${fmt(vc)}).`}</MathText>
                        </span>
                      </div>
                      <p>
                        <MathText math={t.math}>{feedback.text}</MathText>
                      </p>
                      <p className="sr-only">
                        <MathText math={t.math}>{t.result.screenReaderExplanation}</MathText>
                      </p>
                    </div>
                  </MessageBox>
                )}
              </div>
              <span className="streak" role="status" aria-hidden={phase === "done"}>
                <StarFill aria-hidden /> {streakText}
              </span>
            </section>
          </div>

          <DialogRoot size="small">
            <div className="about">
              <DialogTrigger asChild>
                <button type="button" className="about__button" aria-label={t.about.buttonAria}>
                  <span aria-hidden="true">©</span>
                </button>
              </DialogTrigger>
            </div>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t.about.heading}</DialogTitle>
              </DialogHeader>
              <DialogBody>
                <DialogDescription>{t.about.text}</DialogDescription>
                <Text>{t.about.code}</Text>
              </DialogBody>
              <DialogFooter>
                <DialogCloseTrigger asChild>
                  <Button variant="secondary">{t.about.close}</Button>
                </DialogCloseTrigger>
              </DialogFooter>
            </DialogContent>
          </DialogRoot>
        </main>
      </PageContainer>
    </div>
  );
}
