# Strangers in Front of the Sun

A photography exhibition by Sriharsh Ganti, in a place you can walk through. Ten rooms, one colour each. In every room the photographs are the only light.

**Visit: https://s-ganti.github.io/strangers-in-front-of-the-sun/**

![A dark hall over black water, with ten tall doorways, each glowing its own colour](docs/card.jpg)

The name of the exhibition is light, thrown onto the hall from where you stand. From there it reads whole; a few steps to the side and it breaks up over the wall, the ring and the dome. Behind the words a sun takes the colour of the photograph being shown. Stand still in the hall and the name gathers in front of you again.

The title shows the thirty photographs one at a time, each with its own short story: what it is, when it was taken and, where it is known, the place. Any of them can be opened from there.

You start in a dark hall standing in black water, in front of a broken stone ring. Beside each door an old line is cut into the wall under one timeless thing the photograph is about: air, fire, sun, earth, life, water, sky, moon, ocean, night. Each doorway leads to a room built from something inside its main photograph: the railing of a bridge, a reed bed, a building site, a sky full of birds. Thirty photographs hang in them, in black and white, red, orange, yellow, green, cyan, blue, pink, white and black.

## Visiting

| | |
|---|---|
| Choose a photograph | On the title, press or drag along the thirty marks, or use the arrow keys. On a phone you can also swipe. |
| Look | Move the mouse. On a phone, drag. |
| Walk | `W` `A` `S` `D` or the arrow keys, `Shift` to go faster. On a phone, tap the floor. |
| See a photograph | Walk up to it. When you are close enough a button appears: press `E` or click. Wheel or pinch to zoom, drag to move. |
| Step back, or open the menu | `Esc` |
| Go straight to a room | The ten coloured bars in the menu |
| Be guided | `Guided walk`, on the title and in the menu, carries you through all thirty photographs, one from each room, or a theme. Pause, skip, or press a walking key to take over. |
| Watch | Leave the title alone for 90 seconds and it walks round by itself. Add `?idle=off` to the link to stop that. |

It needs a browser with WebGL 2.

## The stories

[`build/stories.json`](build/stories.json) holds a title, place, month and story for each photograph. Dates, shutter times and the seconds between two photographs come from the camera files. Places are given only where something in the picture, or in the pictures taken around it, shows them. The rest are left empty.

## The marks

- **Hall dome:** where the sun stands at noon on each day of a year. The bright points are the days on which these photographs were taken.
- **Above the doors:** the sun, from a first thin edge to an eclipse over the black room.
- **Above the writings:** people, birds, reeds, a boat and a crane, traced from the photographs.
- **Inside each room, by the door:** the room's own seal, the name of the exhibition, and one scratch for every day between its first and its last photograph.

## The ceilings

Each follows a way people have closed the space above their heads. They are free versions, not copies, and are lit only by the photograph below them.

| Room | After |
|---|---|
| Hall | Hagia Sophia, Istanbul: a dome of forty ribs on a ring of forty windows, each window in the colour of the nearest room |
| Black and white | The rose windows of Gothic cathedrals, laid flat |
| Red | The stepped stone galleries of Angkor |
| Orange | The hollow temple towers of southern India |
| Yellow | The branching columns of the Sagrada Familia, Barcelona |
| Green | The hanging stone lotus of southern Indian temples |
| Cyan | The pointed, ribbed nave of a cathedral |
| Blue | None. The photograph is the ceiling. |
| Pink | The sixteen-part dome of the Little Hagia Sophia, Istanbul |
| White | A boat turned over, like the timber roofs of old churches by the sea |
| Black | The rib nets of late Gothic choirs |

## The writings

The lines are real. The originals were checked against published texts, the short English versions were written for this exhibition, and the ages are approximate.

| Room | | Line | From | Text checked in |
|---|---|---|---|---|
| Black and white | Air | A person is like a breath. Their days are a passing shadow. | Psalm 144:4 | Bible Hub, Westminster Leningrad Codex |
| Red | Fire | The wood burns out. The fire passes on, and no one knows its end. | Zhuangzi, chapter 3 | Chinese Text Project |
| Orange | Sun | The sun is the breath of all that moves and all that stands still. | Rigveda 1.115 | Sanskrit Wikisource |
| Yellow | Earth | Every place is our home town. Everyone is our kin. | Kaniyan Pungundranar, Purananuru 192 | Tamil Wikisource |
| Green | Life | As the generations of leaves, so are those of people. | Homer, Iliad 6.146 | Greek Wikisource |
| Cyan | Water | To what shall I compare this world? A boat rowed out at daybreak that leaves no trace. | Sami Mansei, Man'yoshu 351 | Published text of the Man'yoshu, original characters |
| Blue | Sky | Like the way of birds in the sky, their path is hard to trace. | Dhammapada 92 | [SuttaCentral](https://suttacentral.net), set here in Brahmi letters |
| Pink | Moon | The stars around the beautiful moon hide their bright faces when she is full. | Sappho, fragment 34 | Greek Wikisource |
| White | Ocean | Sky on every side, and on every side the sea. | Virgil, Aeneid 3.193 | [The Latin Library](https://www.thelatinlibrary.com) |
| Black | Night | From darkness, lead me to light. | Brihadaranyaka Upanishad 1.3.28 | Sanskrit Wikisource |

## How it is made

| | |
|---|---|
| Light | [`build/light.cpp`](build/light.cpp), multithreaded C++. Every photograph is a lamp. Its light is worked out at every corner of the room, with soft shadows and bounced light, and in the air. |
| Rooms | [`build/rooms.py`](build/rooms.py) builds the geometry and runs the light. |
| Ceilings | [`build/ceilings.py`](build/ceilings.py) |
| Title | The page's own heading is drawn to a picture and thrown into the hall by the shader in [`src/glsl.js`](src/glsl.js), so it meets the stone, the ring's shadow and the water. |
| Ring | [`build/ring.py`](build/ring.py) carves it in Blender. Its panels show wheels, suns, moons, the days of the year, and figures traced from the photographs. A faint warm light sits inside the cracks. |
| Marks | [`build/lore.py`](build/lore.py) draws the ceiling, the scenes and the seals. |
| Picture | three.js with its own shaders: a mirror under the water, light in the air, glow, stone textures |
| Pointer | A small copy of the broken ring that reverses the colours under it. While you walk it is drawn by the renderer, so it costs no frames. |
| Photographs | Shown at full size. Glow, haze and grain are never drawn on them, and `test/walk.mjs` compares what is on screen with the file. |

Measured on 23 December 2026 with `node test/speed.mjs` (headless Edge, Intel Iris Xe integrated graphics, 1920 x 1080): 8 to 13 ms a picture in the rooms and 13 to 17 in the hall, each picture finished completely before the next is started. Walking as a visitor does (`node test/sharp.mjs`) it shows 56 to 61 pictures a second at full sharpness once everything has loaded. If a computer can't keep up, the page lowers its own sharpness, to 55% at the least.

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
node test/walks.mjs desk            # also phone: the title in the hall, every control of a guided walk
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
