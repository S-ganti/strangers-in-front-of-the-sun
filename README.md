# Strangers in Front of the Sun

A photography exhibition by Sriharsh Ganti. At 7:42 on a warm evening, somebody about to propose drops the ring off a bridge. Fourteen photographs carry it back.

**Visit: https://s-ganti.github.io/strangers-in-front-of-the-sun/**

![The title, over a ring as tall as a cathedral standing in the sea](docs/card.jpg)

The ring is small. It doesn't feel small to the person who lost it, so in every room it stands as large as it feels: a building in the sea, a line of arches, a tunnel. In the last room you hand it back, and it's the size of a ring again.

| Room | The ring is | What you do |
|---|---|---|
| The evening | A building standing in the sea | Set off after it |
| The bridge | Half rings, nested, over a dry river | Raise the river until its reflection closes them |
| The sea | Three rings turning inside each other | Throw the ring to a dancer's hand |
| The orchard | A wreath of branches | Be the wind that clears the leaves |
| The last train | A tunnel of hoops | Turn a photograph's four rings until they agree, then go through it |
| The dance | A halo over a dark floor | Move the only light until you find it |
| The bridge, still | Gold, with the sun as its stone | Press and hold, and give it back |
| 7:43 | The first room again | Watch the sun go down |

The sentences are fiction. They're all in [`src/story.js`](src/story.js).

## Visiting

| | |
|---|---|
| Go on | Scroll, tap, `Space`, arrow keys, or the button |
| Go back | Scroll up, or the left arrow |
| Do something | Press and drag where the ring symbol asks. "Show me" does it for you. |
| Look closer | Opens the full-resolution photograph. Wheel or pinch to zoom. |
| All photographs | Press the clock |

**For a gallery screen:** open the link with `?film` on the end and press `F11`. It plays the whole story by itself and starts again. Moving the mouse firmly gives the visitor control.

## How it is made

| | |
|---|---|
| Art style | Each room is printed in five colours chosen by how much light arrives. Only gold, lamps and the photographs keep colours of their own. Ink lines are drawn wherever a surface turns or ends. |
| Global illumination | [`bake/light.cpp`](bake/light.cpp), a multithreaded C++ path tracer: five bounces and 512 rays at every corner of every room, with ambient occlusion included |
| Displacement mapping | Each photograph is split into who stands in front and what is behind, each with its own depth. From where you stand it matches the original. Move, and it opens up. The sea is displaced by four wave trains. |
| Fractal trees | Grown by recursion in [`src/kit.js`](src/kit.js) |
| Alpha masking | Leaves, railings, passers-by, and the figures in the photographs |
| Procedural textures | Stone courses, bark, terraces and clouds are computed, not painted |
| Soft shadows | One 4096-pixel shadow map, six filtered samples |
| Planar reflection | A second camera under the water, skipped whenever no water can be seen |
| Flow map | Water runs round what stands in it |
| Particles | Dust in the light, and 760 loose leaves |
| Volumetric light and bloom | Rays from the sun, a beam in the dance, five levels of glow |

In front of a photograph, all of this steps back: no haze, glow, line or grain is drawn on it. `node test/true.mjs` compares each one on screen with its file.

Measured on 22 December 2026 with `node test/speed.mjs` (headless Edge, Intel Iris Xe integrated graphics, 1920 × 1080, full resolution, 4× edge smoothing): 14 to 17 ms a frame at 13 of the 15 places measured, where 16.7 ms is 60 a second. The leaves are the heaviest at 22 ms, and the last bridge the lightest at 10. Walking between photographs, the middle frame takes 16.7 ms and about one in a hundred takes twice that or more. If a computer can't keep up, the page lowers its own resolution, to 62% at the least.

## Building it

```
npm install
node build.mjs               # src/ -> docs/app.js
node bake/bake.mjs 512       # relight, after changing src/rooms.js or src/kit.js (add 0,3 for only those rooms)
node test/count.mjs          # geometry
node test/true.mjs           # photographs on screen against their files
node test/visit.mjs          # the whole route by mouse, touch and keyboard (add "slow" for real time)
node test/film.mjs           # hands-free (add "slow" for real time)
node test/speed.mjs          # milliseconds a frame
```

Relighting needs [Zig](https://ziglang.org) as the C++ compiler (set `ZIG`). The tests drive Microsoft Edge. `prep/photos.py` makes the web copies from a folder of originals, and `prep/layers.py` splits them into front and back.

## Made with

- [three.js](https://github.com/mrdoob/three.js) (MIT), rendering
- [League Gothic](https://github.com/theleagueof/league-gothic) and [Familjen Grotesk](https://github.com/Familjen-Sthlm/Familjen-Grotesk) (SIL OFL 1.1)

Code is MIT. The photographs are © Sriharsh Ganti, all rights reserved. See [LICENSE](LICENSE).
