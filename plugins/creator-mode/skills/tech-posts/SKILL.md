---
name: tech-posts
description: Threads posts for @chunggtin - true tech stories with a fact-checked Vietnamese caption, an image card and a source reply, scheduled in Buffer. Use when the user wants Threads content, viral tech post ideas, or free Threads slots filled.
argument-hint: "[how many, or a topic] [schedule]"
---

# Tech posts

Each post is a caption, a 1080×1350 card and a source reply. Request: $ARGUMENTS

`<skill>` below is this skill's base directory. The workspace is `~/threads-content`; run `bash <skill>/setup.sh` first, which creates it or fills in what is missing and leaves existing files alone.

## 1. Count and choose

Read `<skill>/../../buffer.md` and count free Threads slots. Make the number the user asked for. With no number, make as many as there are free slots, 3 at most. If the user asked for more than fit, make them all and say which ones have no slot.

A good topic is a **true engineering story, a comparison to everyday dev life, and one big number**: famous bugs and outages, absurd constraints, clever hacks, forgotten origins, real Vietnamese links to tech history. Stories far outperform explainers on this account (RollerCoaster Tycoon 15,176 views, Voyager 11,427, an explainer about the Threads feed 78).

Every topic must be new. Check `topics.md` and the channel's posts (`list_posts` for `["sent"]` and for `["scheduled"]`, separate calls, `includeMetrics: true`), and lean toward what earned likes. Keep similar stories (same company, both about space) apart in the queue. Leave out politics, deaths played for laughs, private individuals, rumours, investment advice, and promotion of the user's employer.

## 2. Check the facts

Open at least two independent sources per story, one primary where it exists (official report, original email, court or museum document). Search snippets and memory are leads, not sources.

Done when every number, date, name and quote in the caption and on the card appears in a page you opened. Where sources disagree, use the cautious version or drop the detail. Mark your own inference as inference in the text. A story that does not hold up gets replaced; fewer posts beats a wrong one.

## 3. Write the caption

Read `voice-examples.md` in the workspace first and match it: casual southern Vietnamese ("tui", "mấy ổng", "vô", "xài"), dev English kept as is, short paragraphs, dry humour, at most one emoji.

- Under 480 characters, plain text, with commas and full stops doing the work of dashes. No hashtags.
- Start inside the story and stop when it is told. Vary the endings: some land a joke, some ask, some just end.
- The owner's personal experiences come only from the owner.
- Source reply: `Nguồn:` then 2-3 URLs, one per line, under 480 characters.

## 4. Make the card

Work in `posts/<YYYY-MM-DD>-<slug>/`. Photos must be public domain, CC0, CC BY or CC BY-SA, with the licence read on the file's own page (Wikimedia Commons, NASA, Openverse). Request Commons files one at a time with a generic User-Agent, and wait on HTTP 429. With no usable photo, use the `terminal` hero and credit it "Hình dựng lại" or "Hình minh hoạ". Real people's photos may be cropped, nothing more.

Write `spec.json` (keys are documented at the top of `render.py`; `credit1` = photo author and licence, `credit2` = data source), then:

`python3 -I ~/threads-content/render.py spec.json card.png`

Open the PNG. Done when the title fits (about 24 characters a line), nothing overlaps or is cut off, the subject and the number read at a glance, and the inset is clear of text.

## 5. Schedule

Follow `buffer.md` for permission and posting. For Threads: `schedulingType: "automatic"`, `mode: "customScheduled"`, `dueAt` = the next gap under Cadence in `buffer.md`, `text` = caption, `assets` = `[{image: {id, metadata: {altText}}}]`, and

`metadata.threads` = `{type: "post", topic: "Tech Threads", thread: [{text: <caption>, assets: <same>}, {text: <source reply>}]}`

After each success add `- <due date> <topic>` to `topics.md`.

## 6. Report

A table of topic, big number, date and time, with links to the cards. Then what the user should look at before it goes out: disputed details, inferences, recreated images, licences that need the credit line kept.
