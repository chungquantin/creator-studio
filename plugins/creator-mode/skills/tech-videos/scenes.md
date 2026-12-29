# Writing scenes

`v<N>.js` sets `window.renderAt(T)`, which draws the frame at second `T` from nothing but `T`, then `window.ready = true`. The voice starts at `LEAD` (0.2 s), so use `t = T - LEAD`. Random values come from `rng(seed)`; `Math.random` and clocks make frames flicker.

## Kit

- `kit.js`: `cues(N)` gives `q('spoken phrase', nth)` = second it starts, `q.end(...)`, `q.last`. It throws if the phrase is not in the script. Also `win`, `pop`, `orbit(cam, [azimuth, elevation, distance, x, y, z])`, `poly`, `rr`, and `plate(parent, w, h, draw, {px, alpha})` for crisp text and screens.
- `cap.js` (re-exported by `kit.js`): `captions(N)`, `keys([[t, ...values]])` for the camera (the same time twice = hard cut), `tag(text, bg, fg)` → `f(position, cam, alpha, newText)`, `show(id, alpha)`.
- `lib.js` for `dark` and `city`: `setup({bg, exposure, env, bloom, dof})`, `inst` (many copies in one draw), `put`, `mesh`, `ss` (smooth step), `lerp`, `clamp`.
- `ink.js` for `ink`: `frame(halfHeight, x, y, z)`, class `Ink` (`l pl bx circ cy man make show`), `stage`, `floor`, `dots`, `face`, `rack`, `laptop`. `land.json` holds world coastlines.

Build each scene as a group on its own `stage`, 300 or more units apart on x, and show only the current one. Copy helpers from the example of the same look.

## Traps

- A `plate` draws itself only when its `draw` takes 3 arguments or fewer. With more, call `redraw(...)` once or it stays blank.
- In `dark`, pale colours with bloom burn out to white. Use deep colours, roughness above 0.35 on large metal, and little emission.
- Text wider than its plate is clipped silently. Give the plate room.
- A long scripted find-and-replace that misses one string saves nothing. Check its exit code before rendering, or you will review old frames.

## Checklist for the contact sheet

- Title and `.panel` text sit at the top left (from y 180), captions at y 1385. Keep the subject between them, and nothing important behind either.
- Labels, badges and people do not cover the thing being explained. Signs are whole, not cut by the frame edge; widen the camera if they are.
- Labels agree with the picture at that moment. If a bar shrinks, its number changes too.
- The title appears within the first second and something moves straight away.
- Vietnamese diacritics are right, and every number matches the script and sources.
- "Mô hình minh hoạ" stays on screen, and a chart that is not to scale says so.
