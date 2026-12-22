// The story. Five worlds; in each, three places where photographs live; at each place, one photograph becomes the next.
// Every sentence is said by the photograph beside it. Change the words here and nowhere else.
import P from './photos.json' with { type: 'json' }

export const WORLDS = [
  { name: 'The sea', open: 'The sun fell into the sea on a Tuesday.', places: [
    [[120, 'The sun fell into the sea on a Tuesday. One small boat saw it go under.'],
      [431, 'For a while it lay on the bottom with its eyes open.'],
      [508, 'Then the water above it began to boil.']],
    [[480, 'Two people were already swimming. They did not ask whose it was.'],
      [482, 'One of them put both arms around it and stood up.']],
    [[332, 'They laid it in the bottom of a boat. Somebody got in beside it, so it would not be alone.'],
      [398, 'It was heavier than it looked. They came back with a bigger boat.']]] },
  { name: 'The tower', open: 'It belonged at the top of the sky, so they carried it there.', places: [
    [[253, 'They walked it through the town at noon. One of them had it inside a coat.'],
      [254, 'When that one got tired, somebody else took it by hand.'],
      [914, 'It was so bright that only the edges of people were left.']],
    [[408, 'Nobody knew how high the sky was. They started building anyway.'],
      [393, 'Everyone who could climb, climbed.']],
    [[198, 'The last of them stood on one foot and reached.'],
      [418, 'That was when it slipped.']]] },
  { name: 'The forest', open: 'It came down through the trees.', places: [
    [[526, 'It came down through the trees, faster than its own light.'],
      [251, 'Every branch that tried to hold it leaned after it as it went.'],
      [245, 'On the ground, it broke.']],
    [[534, 'Somebody was asleep where it landed. Some of it went into their hair.'],
      [535, 'They woke up somewhere higher.']],
    [[518, 'The only witness was made of bronze. They asked it where the rest had gone, and it pointed.'],
      [790, 'The birds had already found the small pieces.']]] },
  { name: 'The city', open: 'By evening everyone had heard.', places: [
    [[74, 'By evening everyone had heard, and they came in through the arches to look for what was left.'],
      [244, 'Someone had a piece the size of a room, and would not open the door.']],
    [[809, 'Someone else hung theirs from a ceiling. People stood in front of it until morning did not come.'],
      [621, 'Somebody put theirs to their lips. It still tasted of salt.'],
      [228, 'The rest went into cars, and was driven round and round until it was only lines.']],
    [[848, 'The trains took some of it underground.'],
      [241, 'By midnight every street had a little, and nobody had the sun.']]] },
  { name: 'The lamp', open: 'Then someone started running.', places: [
    [[234, 'Then someone started running, back across the bridge, with a piece inside their jacket.'],
      [610, 'Two people were already there, looking down at the place where it had gone in.']],
    [[165, 'At the end of the bridge something stood with both arms up, waiting to be handed it.'],
      [875, 'It was a street lamp. It had been standing like that the whole time.']],
    [[781, 'The birds brought theirs back first.'],
      [703, 'Then everybody did. You can still see them, if you stand in the right place: strangers, in front of the sun.']]] }
]
export const MISSING = 'One piece is missing. You have been carrying it since the sea.'
export const GIVEN = 'The giant that followed you was only your shadow. You were the one with the light.'
export const PHOTOS = P
export const LINE = Object.fromEntries(WORLDS.flatMap(w => w.places.flat()))
export const ORDER = WORLDS.flatMap((w, i) => w.places.flatMap((p, j) => p.map(([id, text], k) => ({ id, text, world: i, place: j, k }))))

// Pictures in one place share an area, not a height, so nothing shrinks when a wide one becomes a tall one.
export function sizeOf(id, area = 820) { const a = P[id].w / P[id].h; let w = Math.sqrt(area * a), h = w / a; const k = Math.min(1, 44 / w, 35 / h); return [w * k, h * k] }
