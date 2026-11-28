import React from "react";
import { Composition, staticFile } from "remotion";
import { waitForFonts } from "./brand/fonts";
import { BEATS } from "./film/beats";
import { FILM_FRAMES, FPS, FilmProps, LaunchFilm } from "./film/LaunchFilm";
import { InThisTown, TOWN_FPS, TownProps, townMetadata } from "./town/InThisTown";
import { COMEBACK_FRAMES, ComebackReel, PINNED_FRAMES, PinnedReel, REEL_FPS, THESIS_FRAMES, ThesisReel } from "./social/Reels";
import { QUIZ_FRAMES, QuizFactor, QuizInfinity } from "./social/Quiz";

// Click logs and durations of the recorded clips; a clip not recorded yet is
// left out and its beat shows a placeholder card.
async function loadClips(): Promise<FilmProps["clips"]> {
  const names = [...new Set(BEATS.map((b) => b.clip).filter(Boolean))] as string[];
  const entries = await Promise.all(names.map(async (n) => {
    const res = await fetch(staticFile(`clips/${n}.json`));
    return res.ok ? [n, await res.json()] as const : null;
  }));
  return Object.fromEntries(entries.filter((e): e is NonNullable<typeof e> => !!e));
}

export const Root: React.FC = () => {
  return (
    <>
    <Composition
      id="InThisTown"
      component={InThisTown}
      durationInFrames={300}
      fps={TOWN_FPS}
      width={1080}
      height={1920}
      defaultProps={{ story: "s1", shots: [], music: true } as TownProps}
      calculateMetadata={townMetadata}
    />
    <Composition
      id="InThisTownS2"
      component={InThisTown}
      durationInFrames={300}
      fps={TOWN_FPS}
      width={1080}
      height={1920}
      defaultProps={{ story: "s2", shots: [], music: true } as TownProps}
      calculateMetadata={townMetadata}
    />
    <Composition id="PinnedReel" component={PinnedReel} durationInFrames={PINNED_FRAMES} fps={REEL_FPS} width={1080} height={1920}
      calculateMetadata={async () => { await waitForFonts(); return {}; }} />
    <Composition id="ComebackReel" component={ComebackReel} durationInFrames={COMEBACK_FRAMES} fps={REEL_FPS} width={1080} height={1920}
      calculateMetadata={async () => { await waitForFonts(); return {}; }} />
    <Composition id="ThesisReel" component={ThesisReel} durationInFrames={THESIS_FRAMES} fps={REEL_FPS} width={1080} height={1920}
      calculateMetadata={async () => { await waitForFonts(); return {}; }} />
    <Composition id="QuizCalcFactor" component={QuizFactor} durationInFrames={QUIZ_FRAMES} fps={REEL_FPS} width={1080} height={1920}
      calculateMetadata={async () => { await waitForFonts(); return {}; }} />
    <Composition id="QuizCalcInfinity" component={QuizInfinity} durationInFrames={QUIZ_FRAMES} fps={REEL_FPS} width={1080} height={1920}
      calculateMetadata={async () => { await waitForFonts(); return {}; }} />
    <Composition
      id="LaunchFilm"
      component={LaunchFilm}
      durationInFrames={FILM_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{ clips: {} } as FilmProps}
      calculateMetadata={async ({ props }) => {
        await waitForFonts();
        return { props: { ...props, clips: await loadClips() } };
      }}
    />
    </>
  );
};
