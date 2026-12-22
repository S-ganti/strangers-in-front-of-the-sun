# Strangers in Front of the Sun

A photography exhibition by Sriharsh Ganti, in a place you can walk through. Ten rooms, one colour each. In every room the photographs are the only light.

**Visit: https://s-ganti.github.io/strangers-in-front-of-the-sun/**

![A dark hall over black water, with ten tall doorways, each glowing its own colour](docs/card.jpg)

You start in a dark hall standing in black water. Each doorway leads to a room built from something inside its main photograph: the railing of a bridge, a reed bed, a building site, a sky full of birds. Thirty photographs hang in them, in black and white, red, orange, yellow, green, cyan, blue, pink, white and black.

## Visiting

| | |
|---|---|
| Look | Drag |
| Walk | Click or tap the floor or a door, or use `W` `A` `S` `D` or the arrow keys. `Shift` runs. |
| See a photograph | Click it. Wheel or pinch to zoom, drag to move, `Esc` to go back. `Space` opens the nearest one. |
| Go straight to a room | The ten coloured bars |
| Watch | Leave it alone for 45 seconds and it walks round by itself. Add `?idle=off` to the link to stop that. |

It needs a browser with WebGL 2.

## How it is made

| | |
|---|---|
| Light | [`build/light.cpp`](build/light.cpp), multithreaded C++. Every photograph is a lamp. Its light is worked out at every corner of the room, with soft shadows and bounced light, and in the air. |
| Rooms | [`build/rooms.py`](build/rooms.py) builds the geometry and runs the light. |
| Picture | three.js with its own shaders: a mirror under the water, light in the air, glow, stone textures |
| Photographs | Shown at full size. Glow, haze and grain are never drawn on them, and `test/walk.mjs` compares what is on screen with the file. |

Measured on 22 December 2026 with `node test/speed.mjs` (headless Edge, Intel Iris Xe integrated graphics, 1920 x 1080): 7 to 13 ms a picture in the hall and all ten rooms, where 16.7 ms is 60 a second. If a computer can't keep up, the page lowers its own sharpness, to 55% at the least.

## Running and building

```
npm install
node serve.mjs                      # then open http://localhost:4180
node build/web.mjs                  # src/ -> docs/app.js

zig c++ -O3 -march=native build/light.cpp -o build/light.exe
python build/rooms.py blue          # one room and its light
python build/rooms.py all           # all rooms, then the hall

node test/walk.mjs a                # also b and c: doors, walking, photographs, phone, hands-free
node test/speed.mjs                 # milliseconds a picture (run it alone)
node test/sharp.mjs                 # real frame rate (run it alone)
```

The rooms need Python with NumPy and Pillow, and [Zig](https://ziglang.org) as the C++ compiler. The tests drive Microsoft Edge. `build/photos.py <folder>` makes the web copies from the originals. The black and white room's structure was modelled in Blender and is stored in `build/well.npz`.

Earlier editions are in the git history.

## Made with

- [three.js](https://github.com/mrdoob/three.js) (MIT), rendering
- [Familjen Grotesk](https://github.com/Familjen-Sthlm/Familjen-Grotesk) (SIL OFL 1.1)

Code is MIT. The photographs are © Sriharsh Ganti, all rights reserved. See [LICENSE](LICENSE).
