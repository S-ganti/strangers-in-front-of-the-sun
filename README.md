# Strangers in Front of the Sun

A photography exhibition by Sriharsh Ganti. The sun fell into the sea on a Tuesday. Thirty-four photographs tell what happened next.

**Visit: https://s-ganti.github.io/strangers-in-front-of-the-sun/**

![The title: the words change colour where they stand in front of the sun](docs/card.jpg)

In nearly every one of these pictures somebody is standing between the camera and a light. You never see a face, only the shape a person makes. Put in the right order, they turn out to be about the same thing: strangers looking after a light that is not theirs.

| World | What stands there | What happens |
|---|---|---|
| The sea | The ribs of a drowned ship, ninety metres high | The sun goes under. Two swimmers pick it up. |
| The tower | Scaffolding with no visible top or bottom | They build a way to put it back. It slips. |
| The forest | Trees a hundred metres tall, over still water | It breaks. |
| The city | A canyon of lit windows in the rain | Everybody keeps a piece, and nobody has the sun. |
| The lamp | A white bridge, and a street lamp as tall as a cathedral | They bring it back. One piece is missing. |

The photographs are part of what is built. They hang from the wreck like sails, swing from cranes, grow between roots, and are the lit windows of the city. Press on one and pull, and it runs like wet paint along its own edges, breaks into grains, and settles as the next. Something very large follows you the whole way.

At the end you get a print of your own, made from your visit: the line of light is the way you came, and the sun is the one you stayed with longest.

The sentences are fiction. They are all in [`src/story.js`](src/story.js).

## Visiting

| | |
|---|---|
| Walk | `W A S D` or arrow keys, `Shift` to hurry. On a phone, tap the ground. |
| Look | Mouse, or drag |
| Fly to a photograph | Click it, or `Enter` when you are facing it |
| Turn it into the next | Press and pull, or `Enter` |
| Look closer | Wheel, pinch, or the button. This loads the full-resolution file. |
| Walk on | `Esc` |
| All photographs | `I` |
| Sound | `M` |
| Let it play | `F` |

**For a gallery screen:** open the link with `?film` on the end and press `F11`. It walks itself, turns every photograph, and starts again. Move the mouse firmly and the visitor has control. Left alone, it goes back to playing (`?idle=off` prevents that).

## How it is made

| | |
|---|---|
| Global illumination | [`bake/probes.cpp`](bake/probes.cpp), a multithreaded C++ path tracer, measures the light arriving from every direction at 122,880 points in each world. The page only looks it up. |
| Displacement mapping | The sea is moved by four real wave trains. Each photograph has relief: what is dark in it stands forward. |
| Fractal trees | Grown by recursion in [`src/geo.js`](src/geo.js) |
| Alpha masking | Leaves, railings, passers-by, and the torn edges of the photographs |
| Procedural textures | Concrete, steel, bark, moss, wet stone and every window are computed, not painted |
| Soft shadows | The further away the thing in front of the light, the softer its edge |
| Ambient occlusion | Measured on screen, in the same pass as the light shafts |
| Planar reflection | A second camera under the water draws the sea, the pools and the wet street |
| Flow maps | Water runs round what stands in it. Each photograph is its own flow map. |
| Particles | Sparks, dust, leaves, rain, birds, traffic, and 39,648 grains of photograph |
| Volumetric light and bloom | Shafts marched through the shadow map; five levels of glow |

The photographs are left out of all this. When you stand in front of one it is drawn at the resolution of your screen in its own colours, with no grading, glow or grain.

Measured on 22 December 2026 with `node test/speed.mjs` (headless Edge, Intel Iris Xe integrated graphics, 1920 × 1080 screen): 55 to 60 FPS in all five worlds. On that laptop the scenery is drawn at 60 to 78% of the screen's resolution and sharpened to hold that speed. A stronger graphics card gets the full resolution and finer edges.

## Building it

```
npm install
node build.mjs               # src/ -> docs/app.js
node bake/bake.mjs 512       # relight, after changing src/places.js (add a number 0-4 for one world)
node test/visit.mjs          # one visitor, start to finish, real input (add "phone")
node test/film.mjs           # the whole thing hands-free, in real time
node test/speed.mjs          # frame pacing
```

Relighting needs [Zig](https://ziglang.org) as the C++ compiler (set `ZIG`). The tests drive Microsoft Edge. `prep/photos.py` makes the web copies from a folder of originals.

## Made with

- [three.js](https://github.com/mrdoob/three.js) (MIT), rendering
- [League Gothic](https://github.com/theleagueof/league-gothic) and [Familjen Grotesk](https://github.com/Familjen-Sthlm/Familjen-Grotesk) (SIL OFL 1.1)

Code is MIT. The photographs are © Sriharsh Ganti, all rights reserved. See [LICENSE](LICENSE).
