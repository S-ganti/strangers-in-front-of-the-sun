# Strangers in Front of the Sun

A photography exhibition by Sriharsh Ganti. Twelve photographs, told as one day. The thirteenth is of you.

**Visit: https://s-ganti.github.io/strangers-in-front-of-the-sun/**

![The title: the words change colour where they stand in front of the sun](docs/card.jpg)

In nearly every one of these pictures somebody is standing between the camera and a light. You never see a face, only the shape a person makes. The building is made from that. Each hall ends in a sun, and you leave by walking into it.

| Hall | Photographs | What it takes from them |
|---|---|---|
| Morning | 480, 508, 425 | Still water, teal walls, one sun. You walk on the reflection. |
| Noon | 659, 914, 891, 234 | White plaster, black sky, hard shadows. Your own shadow falls across the walls. |
| After dark | 74, 809, 172, 848 | Burning arches, a blue sun, light trails, a turning tunnel. |
| White | 165, 13 | No walls. The last stranger turns out to be a street lamp. |

Every photograph opens at full resolution, in its own colours. Then you can step inside it. The world begins as the photograph, opens past its frame, and closes back into it: bring two bathers together with the tide, stand a man in front of the sun until it goes black, run along a railing and hear it, touch a street lamp and see what it was made of.

The last print is blank until you reach it. It develops from your visit: the line of light is the path you walked, the sun is the one you stayed with longest, and you can choose another.

## Visiting

| | |
|---|---|
| Walk | `W A S D` or arrow keys, `Shift` to hurry. On a phone, tap the floor. |
| Look | Mouse, or drag |
| Open a photograph | Click it, or `Enter` when you are facing it |
| Look closer | Wheel, pinch or double-click |
| Back | `Esc` |
| All twelve | `I` |
| Sound | `M` |
| Let it play | `F` |

**For a gallery screen:** open the link with `?film` on the end and press `F11`. It walks itself, opens every photograph and world, and starts again. Move the mouse firmly and the visitor has control. After 150 seconds with nobody there it goes back to playing (`?idle=off` prevents that).

## How the light works

The light is computed once, offline, and then only looked up. [`bake/bake.cpp`](bake/bake.cpp) is a small multithreaded C++ path tracer. It follows light through up to eight bounces from every sun, lamp and photograph, so a print really does tint the wall beside it. The result is denoised and stored as half a megabyte or less per hall. The page adds what has to be live: the sharp noon sun and your shadow, the mirrored floors, and the glow of the air around each lamp.

Measured on 22 December 2026 with `node test/speed.mjs` (headless Edge, Intel Iris Xe integrated graphics): 60 FPS at a native 1920 × 1080 in all four halls and in the eight worlds sampled. If a device cannot keep up, the page lowers its resolution until it can.

## Building it

```
npm install
node build.mjs             # src/ -> docs/app.js
node test/visit.mjs        # one visitor, start to finish, real input (add "mobile" for a phone)
node test/worlds.mjs       # every world, played to its end
node test/speed.mjs        # frame pacing
```

To change the building, edit [`src/plan.js`](src/plan.js) and relight it with `node bake/bake.mjs 900`. That needs [Zig](https://ziglang.org) as the C++ compiler (set `ZIG`) and [Open Image Denoise](https://github.com/RenderKit/oidn/releases) (set `OIDN` to `oidnDenoise`). It takes about half a minute. The sentences beside the photographs are the `text` values in the same file.

## Made with

- [three.js](https://github.com/mrdoob/three.js) (MIT), rendering
- [Intel Open Image Denoise](https://github.com/RenderKit/oidn) (Apache-2.0), used on the baked light, not shipped
- [League Gothic](https://github.com/theleagueof/league-gothic) and [Familjen Grotesk](https://github.com/Familjen-Sthlm/Familjen-Grotesk) (SIL OFL 1.1)

The halls owe something to Olafur Eliasson's *The Weather Project* and James Turrell's light rooms.

Code is MIT. The photographs are © Sriharsh Ganti, all rights reserved. See [LICENSE](LICENSE).
