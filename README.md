# Creator Studio

Vietnamese tech content for Threads [@chunggtin](https://www.threads.com/@chunggtin) and TikTok [@tn.quan.chung](https://www.tiktok.com/@tn.quan.chung): the finished work, and the Claude Code skills that make and schedule it.

## What is here

| Folder | Contents |
|---|---|
| `plugins/creator-mode/` | The plugin: `/creator-mode:tech-posts` and `/creator-mode:tech-videos`, with their drawing kits |
| `plugins/video-making/` | The plugin: `/video-making:voxel-tiktok` for vertical voxel films, and `voice/`, tools that read any script in your own voice on your own computer |
| `voices/` | Tin's voice: recordings, the learned voice, and lines read for finished clips |
| `content/tiktok/` | 10 finished videos, each with cover, caption, script, voice and sources. `source/` holds the animation code, `looks/` the first style tests |
| `content/youtube/` | Long films in English: the *Detour* channel (`detour/`) and the first film idea, *Could You Build a Smartphone If You Woke Up in 1950?* |
| `content/threads/` | 11 posts with image cards and source links, plus the list of used topics |
| `automations/` | Prompts of the two daily tasks that refill the Buffer queues |

Posting dates are in [content/tiktok/README.md](content/tiktok/README.md) and [content/threads/topics.md](content/threads/topics.md).

## Get the files

Videos and voice files are stored with Git LFS (about 600 MB).

```bash
git lfs install
git clone https://github.com/chungquantin/creator-studio.git
```

To skip the large files, put `GIT_LFS_SKIP_SMUDGE=1` before `git clone`.

## Install the skills

```bash
claude plugin marketplace add chungquantin/creator-studio
claude plugin install creator-mode@creator-studio
claude plugin install video-making@creator-studio
```

If an older copy sits in `~/.claude/skills/creator-mode`, remove it first so the two do not clash.

Needed: macOS with Google Chrome, Node, Python 3 and ffmpeg, plus the Buffer and ElevenLabs connectors in Claude. The first run creates `~/threads-content` and `~/tiktok-content`, where new work is made.

```
/creator-mode:tech-posts 5 schedule
/creator-mode:tech-videos how DNS works
```

Without the word "schedule", the skills show the finished work and ask before anything goes to Buffer.

## Set up the daily tasks

The files in `automations/` are copies for reference. To use one on another computer, ask Claude to create a daily scheduled task with that file as its prompt. The live versions are in `~/.claude/scheduled-tasks/`.

## Before making this public

- `voices/` lets anyone make a computer sound like Tin.
- `plugins/creator-mode/buffer.md` has the Buffer organization and channel IDs. They are not passwords, but they are specific to these accounts.
- Scheduled posts that are not out yet can be read here.
- Photos on some Threads cards are CC BY or CC BY-SA. Keep the credit line on each card.
- The Be Vietnam Pro font files are under the [SIL Open Font License 1.1](https://openfontlicense.org).
