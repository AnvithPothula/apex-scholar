# Apex Scholar launch film
This is the launch video for Apex Scholar: 93 seconds, music only, 16:9 at 60 fps. It's made with [Remotion](https://www.remotion.dev/) (videos written in React) from real recordings of the app.

<p align="center">
  <img src="docs/opening.jpeg" alt="The film's opening title" width="49%">
  <img src="docs/end-card.jpeg" alt="The film's end card" width="49%">
</p>

Each beat puts one short line of text over a real clip of the app, timed to the music:

<p align="center">
  <img src="docs/score-beat.jpeg" alt="A beat showing the predicted score" width="49%">
  <img src="docs/exam-beat.jpeg" alt="A beat showing the practice test screen" width="49%">
</p>

### How to run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev          # opens Remotion Studio to preview and edit
npm run render       # out/launch-film-1080p.mp4
npm run render:4k    # out/launch-film-2160p.mp4
```

### Recording the footage

All the clips are real screen recordings of the app, made with [Playwright](https://playwright.dev/). Start the app first (`npm start` in `ap-prep-hub`), then:

```bash
node capture/seed-demo.mjs          # fills the capture account with made-up demo data
node capture/record.mjs --login     # sign in once
node capture/record.mjs --all       # records every shot in shots.mjs
```

Each shot is saved to `public/clips/<shot>.mp4`, along with a `.json` log of the clicks, which the film uses to draw the cursor.

### Where things are

```
src/film/beats.ts       the on-screen text and timing, one entry per beat
src/film/LaunchFilm.tsx the video itself
src/brand/              logo and fonts
public/                 clips, music, sound effects, photos
```
