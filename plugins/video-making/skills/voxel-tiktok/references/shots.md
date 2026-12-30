# Shots and sound

Read `docs/GUIDE.md` for models, scenes and films, and `stories/starship/shots.ts` for a whole film of worked examples. What exists already: `library/modern/README.md` (people, street, rooms, country) and `library/space/README.md` (rockets, fire, smoke) and `library/cafe/README.md` (shop, price slices, phone) and `library/chips/README.md` (AI robot, scales, coins, boards, shelves, bakeries) , `library/money/README.md` (gold, locks, keys, signs with numbers, ladder, dominoes) and `library/wires/README.md` (voices, masks, calls, meters, data centers, lamps), `library/home/README.md` (shopping, slices of a price, stairs of years, flats, loans) and `library/places/README.md` (ground, trees, rooms, skylines) and `library/travel/README.md` (planes, airport, luggage, Tết) and `library/bonus/README.md` (envelopes, money at one scale, market, workshops, contract). Merge libraries with `models: [...library, ...space, ...cafe, ...chips, ...money, ...wires, ...home, ...places, ...travel, ...bonus]`. Floors, streets, rooms and six kinds of light are ready in `stories/sets.ts`. Glowing parts each light the scene, so keep them few in a night shot. Something that drops in must start above the picture: 5 blocks up is seen in a wide shot, 10 is not. To draw several strips at once give each its own folder: `VOUT=/some/folder node tools/story.ts strip NAME SHOT ...`. When the top of the picture holds a sign or windows, put small print under the captions: `small(shot, text, 0.3, 0.775)`. Make new models in `library/` so later episodes have them, and look at each with `node src/cli.ts look`.

## Every shot happens somewhere

The user asked for detailed settings and finished light, as in their own game. Never stand a shot on a bare `stage` floor before a plain color.

- `stories/places.ts` has whole places: `park(hour)`, `rented()`, `office(hour)`, `hall()`, `clutter()` for a street, `heights()` for rooftops, `terminal(hour)`, `airfield(hour)`, `cabin()` and `yard(hour)` in the country, `courtyard(hour)` for a company yard and `market(hour)` for a Tết market (these two need `bonus`; the four before them need `travel` among the models). Spread one into the actors and use its light: `OUT.morning | day | dusk | night` outdoors, `IN.sun | gold | gray | lamp` indoors. `stories/mua-nha/shots.ts` uses nearly all of them.
- Each keeps about 6 blocks clear in the middle. Pass `skip: ['rug']` to leave out what stands in the way, and `wide: true` when the subject is tall.
- Pick the place for what the line says, use at least four in a film, and change the hour as the story turns.
- A new place goes into `library/places` and `places.ts`, not into one story, with small signs of life: something hung up, something growing, something left on the floor.
- The place must lose to the subject: paler or darker, behind, and with nothing bright beside a face. Look at one frame at full size before rendering.

## `stories/kit.ts`

- `story({ dir, lines, reader, models, rest })` gives `len` (seconds of each shot), `when(shot, word)` (when a word is said), `add(...)`, `small(...)` (small print on top) and `film(...)`. `rest` leaves quiet after a line; give the biggest moments 1 to 2 seconds.
- `one`, `drift` and `keys` make actors, slow moves and timed moves.
- Tie the event in the picture to the word that names it: `const T = when('chup', 'chụp')`. Never type a time near the end of a shot; the next reading will be a different length.

## Framing for a phone

- One subject per shot, filling a third to half of the height. The user has said it before: scenery must never compete with who or what matters. Darken, blur or simplify what is behind.
- Captions sit at 0.72 of the height and small print at 0.115. Keep faces and hands between 0.2 and 0.65, and nothing important at the right edge or the bottom fifth, where the app draws its buttons.
- `radius` is the camera's framing size in blocks: about 1 for a face, 2 for a person and a thing, 4 and up for a building.
- Never let the camera see past the edge of the ground. Put houses, hills, sea or sky behind, and ground in front.
- `raise(camera, 0.22)` from `kit.ts` aims lower, which lifts the subject clear of the captions. The picture is only about 1.1 `radius` wide, so two things side by side need a small gap or a bigger `radius`.
- A low camera far away can end up under the ground: add more `street` or floor toward the viewer and keep `tilt` above about -5 in wide shots.
- Pavement in `street` is 0.5 blocks high; people stand at `y` 0.5 there.

## Keeping it alive

- Change something from shot to shot: distance, height, side, time of day. Alternate wide and close, and go below or above at least twice.
- Every camera drifts a little. Big moves belong to big moments.
- Use light to tell the story: warm for people, cold for cost, dusk for the great moment.
- People react: `look-up`, `startle`, `smile`, `slump`. Bring the everyday comparison to life with Nam and his motorbike.
- Things that touch must touch. Check hands, feet and anything held in `strip`.

## Sound

`node src/cli.ts sounds` lists effects and instruments. All are made by the engine, so nothing needs a license.

- An effect on the moment something lands, exactly at the same `when` as the picture. Two or three beds (wind, city, rain) under scenes.
- Music carries the shape: a light pulse for the explaining, thin piano for the cost, building again for the event, and **silence just before the greatest moment**.
- The voice is added and music turned down under it by itself. After `render`, read the loudness of each shot: they should be within a few dB of each other, near -16 LUFS overall.
- Write a new tune for each episode. Other people's songs are never used.

## Made-up stories at a run

A story told fast needs a new picture about every second and a half. `quick(name, [{ from, note, mood, make, cut }, ...])` in `stories/kit.ts` puts several pictures under one line of `script.ts`: `from` is a moment of the line, usually `when(name, word)`, and `make(clock, long)` gives actors and camera, with `clock(t)` turning a moment of the line into a moment of that picture. Voice, captions and sound stay with the line and run across the cuts, so cue sounds in the line's own time. `stories/don-la` is the worked example.

Fill the frame: one or two people, seen from the knees up, and one bright thing. Change the place, the size or the angle at every cut, or the cut looks like a mistake. Show the joke; the words only set it up. In `SOURCES.md` write that the story is made up.
