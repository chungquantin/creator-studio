# Could You Build a Smartphone If You Woke Up in 1950?

A long animated YouTube film in English, about 21 minutes. In progress: the script is waiting for approval.

| File | What it is |
|---|---|
| [SCRIPT-v3.md](SCRIPT-v3.md) | **Current script**, narrated by Gus. `SCRIPT.md` and `SCRIPT-v2.md` are older versions |
| [SOURCES.md](SOURCES.md) | Where each fact comes from, and what is invented |
| [PLAN.md](PLAN.md) | Production plan and order of work |
| [style-frame-3/shop.jpg](style-frame-3/shop.jpg) | **Current look**, with Gus and Minh. `style-frame/` and `style-frame-2/` are earlier looks |
| [pilot/pilot.mp4](pilot/pilot.mp4) | First 70 seconds, finished. Still uses the earlier narrator, Ada, and the old wording |

## Rebuild the pilot

Needs macOS with Google Chrome, Node, Python 3 and ffmpeg. `render.js` loads `puppeteer-core` from `~/tiktok-content/source/node_modules`.

From `pilot/`: run `mkdir parts`, render the six parts named in `list.txt` with `node render.js video <from> <to> parts/pN.mp4` (seconds, 0 to 70), run `python3 fx.py` in `audio/`, then `./build.sh`. The parts and WAV files are left out of the repo because these steps make them again.

The voice, music and most sound effects were made with ElevenLabs.
