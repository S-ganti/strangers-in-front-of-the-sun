# Strangers in Front of the Sun

A photography exhibition by Sriharsh Ganti, in a place you can walk through. Ten rooms, one colour each. In every room the photographs are the only light.

**Visit: https://s-ganti.github.io/strangers-in-front-of-the-sun/**

![A dark hall over black water, with ten tall doorways, each glowing its own colour](docs/card.jpg)

The title shows the thirty photographs one at a time, each with its own short story: what it is, when it was taken and, where it is known, the place. Any of them can be opened from there.

You start in a dark hall standing in black water, in front of a broken stone ring. Beside each door an old line is cut into the wall, chosen for the photograph behind it. Each doorway leads to a room built from something inside its main photograph: the railing of a bridge, a reed bed, a building site, a sky full of birds. Thirty photographs hang in them, in black and white, red, orange, yellow, green, cyan, blue, pink, white and black.

## Visiting

| | |
|---|---|
| Choose a photograph | On the title, press or drag along the thirty marks, or use the arrow keys. On a phone you can also swipe. |
| Look | Move the mouse. On a phone, drag. |
| Walk | `W` `A` `S` `D` or the arrow keys, `Shift` to go faster. On a phone, tap the floor. |
| See a photograph | Walk up to it. When you are close enough a button appears: press `E` or click. Wheel or pinch to zoom, drag to move. |
| Step back, or open the menu | `Esc` |
| Go straight to a room | The ten coloured bars in the menu |
| Watch | Leave the title alone for 90 seconds and it walks round by itself. Add `?idle=off` to the link to stop that. |

It needs a browser with WebGL 2.

## The stories

[`build/stories.json`](build/stories.json) holds a title, place, month and story for each photograph. Dates, shutter times and the seconds between two photographs come from the camera files. Places are given only where something in the picture, or in the pictures taken around it, shows them. The rest are left empty.

## The marks

- **Hall ceiling:** where the sun stands at noon on each day of a year. The bright points are the days on which these photographs were taken.
- **Above the doors:** the sun, from a first thin edge to an eclipse over the black room.
- **Above the writings:** people, birds, reeds, a boat and a crane, traced from the photographs.
- **Inside each room, by the door:** the room's own seal, and one scratch for every day between its first and its last photograph.

## The writings

The lines are real. The originals were checked against published texts, the short English versions were written for this exhibition, and the ages are approximate.

| Room | Line | From | Text checked in |
|---|---|---|---|
| Black and white | Every place is our home town. Everyone is our kin. | Kaniyan Pungundranar, Purananuru 192 | Tamil Wikisource |
| Red | A generation goes, a generation comes, and the earth stands for ever. | Ecclesiastes 1:4 | Hebrew Wikisource |
| Orange | The sun is the breath of all that moves and all that stands still. | Rigveda 1.115 | Sanskrit Wikisource |
| Yellow | The one who built this palace. | Darius, doorway at Persepolis | [Livius, DPa](https://www.livius.org/sources/content/achaemenid-royal-inscriptions/dpa/), and Kent, Old Persian |
| Green | As the generations of leaves, so are those of people. | Homer, Iliad 6.146 | Greek Wikisource |
| Cyan | Cut doors and windows to make a room. The room is useful because of what is not there. | Dao De Jing 11 | Chinese Wikisource |
| Blue | Like the way of birds in the sky, their path is hard to trace. | Dhammapada 92 | [SuttaCentral](https://suttacentral.net), set here in Brahmi letters |
| Pink | The stars around the beautiful moon hide their bright faces when she is full. | Sappho, fragment 34 | Greek Wikisource |
| White | We sail out of the harbour, and the lands and cities draw back. | Virgil, Aeneid 3.72 | [The Latin Library](https://www.thelatinlibrary.com) |
| Black | From darkness, lead me to light. | Brihadaranyaka Upanishad 1.3.28 | Sanskrit Wikisource |

## How it is made

| | |
|---|---|
| Light | [`build/light.cpp`](build/light.cpp), multithreaded C++. Every photograph is a lamp. Its light is worked out at every corner of the room, with soft shadows and bounced light, and in the air. |
| Rooms | [`build/rooms.py`](build/rooms.py) builds the geometry and runs the light. |
| Ring | [`build/ring.py`](build/ring.py) carves it in Blender. Its panels show wheels, suns, moons, the days of the year, and figures traced from the photographs. A faint warm light sits inside the cracks. |
| Marks | [`build/lore.py`](build/lore.py) draws the ceiling, the scenes and the seals. |
| Picture | three.js with its own shaders: a mirror under the water, light in the air, glow, stone textures |
| Pointer | A small copy of the broken ring that reverses the colours under it. While you walk it is drawn by the renderer, so it costs no frames. |
| Photographs | Shown at full size. Glow, haze and grain are never drawn on them, and `test/walk.mjs` compares what is on screen with the file. |

Measured on 22 December 2026 with `node test/speed.mjs` (headless Edge, Intel Iris Xe integrated graphics, 1920 x 1080): 9 to 14 ms a picture in most rooms, 17 in the first room and 15 to 18 in the hall, each picture finished completely before the next is started. Walking as a visitor does (`node test/sharp.mjs`) it shows 57 to 60 pictures a second at full sharpness. If a computer can't keep up, the page lowers its own sharpness, to 55% at the least.

## Running and building

```
npm install
node serve.mjs                      # then open http://localhost:4180
node build/web.mjs                  # src/ -> docs/app.js

zig c++ -O3 -march=native build/light.cpp -o build/light.exe
python build/rooms.py blue          # one room and its light
python build/rooms.py all           # all rooms, then the hall
node build/writings.mjs && python build/writings.py   # the lines on the walls
python build/lore.py                # ceiling, scenes, seals, and the days for the scratches

node test/walk.mjs a                # also b and c: doors, walking, photographs, phone, hands-free
node test/stories.mjs desk          # also phone: the title, all thirty stories, their contrast, the pointer
node test/early.mjs                 # pressing "Walk in" before the hall has loaded
node test/hands.mjs a               # also b: mouse, menu, Esc, walls, all thirty photographs
node test/door.mjs                  # nothing jumps at a doorway
node test/solid.mjs                 # nobody walks through a photograph
node test/speed.mjs                 # milliseconds a picture (run it alone)
node test/sharp.mjs                 # real frame rate (run it alone)
```

The rooms need Python with NumPy and Pillow, and [Zig](https://ziglang.org) as the C++ compiler. The tests drive Microsoft Edge. `build/photos.py <folder>` makes the web copies from the originals. The black and white room's structure was modelled in Blender and is stored in `build/well.npz`.

Earlier editions are in the git history.

## Made with

- [three.js](https://github.com/mrdoob/three.js) (MIT), rendering
- [Familjen Grotesk](https://github.com/Familjen-Sthlm/Familjen-Grotesk) (SIL OFL 1.1)
- [Noto](https://fonts.google.com/noto) (SIL OFL 1.1), [Inter](https://rsms.me/inter/) (SIL OFL 1.1) and Segoe UI Historic, for the writings

Code is MIT. The photographs are © Sriharsh Ganti, all rights reserved. See [LICENSE](LICENSE).
