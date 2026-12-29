---
name: tech-videos
description: TikTok explainers for @tn.quan.chung - vertical 3D or ink-drawn animations of how tech works, with Vietnamese ElevenLabs voiceover and word-by-word captions, scheduled in Buffer. Use when the user wants TikTok or short tech videos, or free TikTok slots filled.
argument-hint: "[how many, or a topic] [schedule]"
---

# Tech videos

Each video is 70-110 seconds (always under 2 minutes), 1080×1920, 30 fps, drawn in code and timed to the voice. Request: $ARGUMENTS

`<skill>` below is this skill's base directory. The workspace is `~/tiktok-content`: one folder per video (`11-slug/`) plus `source/` with the drawing code. Run `bash <skill>/setup.sh` first (add a path to use another workspace); it creates or completes the workspace and leaves existing files alone. Number new videos from 11 up: 1-10 are taken, and `source/` holds v4, v5 and v7-v10 as worked examples.

## 1. Count and choose

Read `<skill>/../../buffer.md` and count free TikTok slots. Make the number the user asked for. With no number, make one. Check the channel's sent and scheduled posts so every topic is new.

Lead with **something the viewer has seen happen**, then explain it: "Why does a film go blurry?" rather than "How adaptive streaming works". One idea per video; a big subject becomes a series.

Pick the look by topic, and vary looks across a batch:

| Look | Suits | Examples |
|---|---|---|
| `dark` 3D cutaway | hardware, inside a computer, AI | v5, v8 |
| `city` miniature | queues, limits, crowds, traffic | v7, v10 |
| `ink` drawing | networks, systems, physics | v4, v9 |

## 2. Script

Write `NN-slug/voice-script.txt` in plain spoken Vietnamese, one paragraph per beat. The voice reads about 3.2 words a second, so 75 seconds is about 240 words.

- Hook in the first sentence, then a mechanism shown step by step, a real example, and an ending that returns to the opening or asks one question.
- Spell numbers and symbols the way they are said ("ba phút", "chấm com"). To show digits in the captions, add `NN-slug/numbers.json`: `[["ba mươi mốt", "31"]]`, longer phrases first.
- Check each claim against a source you opened, and list the sources in `sources.md` along with which numbers are only illustrative.

Done when every claim has a source or is marked illustrative.

## 3. Voice

ElevenLabs connector tools: `creative_create_flow`, `creative_generate_speech`, `creative_transcribe_audio`, `creative_get_flow_run_status`. Voice Hao `M0rVwr32hdQ5UXpkI3ni`, model `eleven_v4`, `generations_count: 1`, all scripts on one flow. A 75-second script has cost 500-700 credits. Generating again charges again, so read a run's status before repeating it. If credits run out, finish the videos that have a voice, then tell the user which scripts are waiting.

Save each result as `NN-slug/voice.mp3`, transcribe it on the same flow, and download its `words.json` (links expire; ask for the run status again for fresh ones). Then in `source/`:

`python3 -I align.py <N> <NN-slug> <words.json>`

Done when it prints `differences: []`, or each difference is only spelling. Put anything the voice misread in the report.

## 4. Scenes

Read [scenes.md](scenes.md) before writing any scene, and the example for your look. Then:

1. `python3 -I mk.py <N> <look> '<title line 1>' '<title line 2>' '<extra css>' '<extra html>'` writes the page.
2. Write `v<N>.js`, taking every time from `cues(N)` so picture and voice stay together. Change scene every 4-8 seconds. The user wants visuals that are **super detailed and advanced**.
3. `./stills.sh v<N> "1.5 4 9.2 …"` with one time per scene and per change of state, then open the contact sheet.

Done when a sheet covering every scene passes the checklist in `scenes.md`. Expect two or three rounds.

## 5. Render and check

`./build.sh v<N> <NN-slug> <voice length + 0.6> <cover second>` makes `video.mp4` and `cover.jpg`; choose a cover second that shows the title. A 75-second video takes about 100 seconds with three rendering at once, so run it in the background, up to four together.

`./check.sh <NN-slug>`, then open its contact sheet. Done when it is 1080×1920 h264/aac, near -15 LUFS, under 100 MB, with no black or freeze lines, and the frames look right.

You cannot hear the audio. Say so, and ask the user to listen before the first one goes out.

## 6. Folder and schedule

Write `caption.txt`: two short sentences, one question, five hashtags ending in `#giaithichcongnghe`. Add the row to the workspace `README.md`.

Follow `buffer.md` for permission and posting. One video a day, at the posting times `get_channel` lists, after the last one queued. For TikTok: `schedulingType: "automatic"`, `mode: "customScheduled"`, `dueAt` with `+07:00`, `text` = caption, `assets` = `[{video: {id, metadata: {thumbnailOffset: <cover second × 1000>}}}]`, `metadata` = `{tiktok: {isAiGenerated: true}}` (the voice is AI, so the label stays on).

## 7. Report

Send the videos to the user. Table of video, length, date and time. Then the credits used, what was not checked by ear, illustrative or dated numbers, and the sources.
