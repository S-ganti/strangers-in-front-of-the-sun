// One small ring, one evening, and everyone who had it for a minute. Every sentence in the exhibition is here: change any of them.
import SIZE from './photos.json' with { type: 'json' }
export const PHOTOS = SIZE
// say: what is told on arrival. hint: how to help. after: what is told once you have.
export const STORY = [
  { name: 'The evening', beats: [
    { say: 'At 7:42 on a warm evening, somebody dropped a ring off a bridge.' },
    { photo: 120, say: 'The sun was about to go down. It saw the whole thing, and decided to wait.' }] },
  { name: 'The bridge', beats: [
    { say: 'It was a very small ring. It did not feel small.' },
    { photo: 610, say: 'They had carried it in their coat for nine days, waiting for the right moment. Then the box opened upside down.' },
    { photo: 664, act: 'tide', say: 'It bounced once on the railing and went under the bridge, where nobody could reach.', hint: 'Drag up to raise the river', after: 'So the river came up and lifted it out. From down there, it was as big as the bridge.' }] },
  { name: 'The sea', beats: [
    { photo: 480, say: 'The river gave it to the sea. The sea gave it to two swimmers. “Yours?” “No. Yours?”' },
    { photo: 198, act: 'throw', say: 'Someone on the beach had a hand in the air. They were only dancing.', hint: 'Pull the ring back, then let go', after: 'They caught it anyway.' }] },
  { name: 'The orchard', beats: [
    { photo: 781, say: 'Then a crow took it. It wanted the ring more than anyone had wanted anything, for about a mile.' },
    { photo: 534, act: 'wind', say: 'It opened its beak to sing, and the ring fell into the leaves beside someone asleep.', hint: 'Brush the leaves away', after: 'They woke up holding it, late for the last train.' }] },
  { name: 'The last train', beats: [
    { photo: 853, act: 'turn', say: '“Did anyone lose this?” The whole carriage looked, and the whole carriage said no.', hint: 'Turn the rings until the train runs true', after: 'All but one. “There were two people on a bridge. They were looking at the water.”' },
    { photo: 848, say: 'So the ring changed hands, and changed trains, and started back.' }] },
  { name: 'The dance', beats: [
    { photo: 809, act: 'light', say: 'The short way to the bridge went through a dance. Halfway across, it slipped out of a pocket.', hint: 'Move the light until you find the ring', after: 'Three hundred people stood still, so that nobody would step on it.' },
    { photo: 705, say: 'A person nobody knew picked it up, held it to the light, and ran.' }] },
  { name: 'The bridge, still', beats: [
    { photo: 703, say: 'They ran straight at the sun, which had not moved. It was still 7:42.' },
    { photo: 875, say: 'The lamp was on. The railing was there. So were the two of them, still looking down.' },
    { act: 'give', say: '“Excuse me. Is this yours?”', hint: 'Press and hold to give it back', after: 'It was a very small ring, after all.' }] },
  { name: '7:43', beats: [
    { photo: 914, say: '“Yes,” said the other one, before the question.' },
    { say: 'Then the sun went down.', end: true }] }
]
export const WORLD = [0, 1, 2, 3, 4, 5, 6, 0]   // the last chapter is the first place again, seen after
export const HANG = STORY.map(r => r.beats.filter(b => b.photo).map(b => b.photo)), ORDER = HANG.flat()
