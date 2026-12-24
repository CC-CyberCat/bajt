// Animal shapes: 11 dots wide, 10 high. Letters are color roles (skins.ts).
// Everyone has eyes in rows 3–5 at the same spots, so the activities are shared by all.
// The drawing faces right; on screen it is mirrored.
type Ten = readonly [string, string, string, string, string, string, string, string, string, string]
type Three = readonly [string, string, string]
type Five = readonly [string, string, string, string, string]
export type Pixel = readonly [x: number, y: number, color: string]
type Swing = Record<'low' | 'middle' | 'high', readonly Pixel[]>

export type Animal = {
  front: Ten
  turned: Ten
  // The hat replaces the three top rows: a cap whose pompom hangs over one ear
  frontHat: Three
  turnedHat: Three
  // Closed eyes: what fills the eye and the color of the eyelid line
  lid: readonly [fill: string, line: string]
  tail: Swing
  // Lying down: five bottom rows across the whole frame, the head from front goes on top
  lying: Five
  lyingTail: Swing
}

const stub = (color: string, x = 2): Swing => ({
  low: [[x, 9, color]],
  middle: [[x, 9, color], [x, 8, color]],
  high: [[x, 8, color]],
})

const cat: Animal = {
  front: [
    'DD.......DD',
    'DTD.....DTD',
    'GGGGSSSGGGG',
    'SGNNGSGNNGS',
    'GGNEGGGENGG',
    'SGNEGGGENGS',
    '.GGLLPLLGG.',
    '...GGLGG...',
    '...GGLGG...',
    '...DD.DD...',
  ],
  turned: [
    'DD......DD.',
    'DTD....DTD.',
    'GGGGGSSSGGG',
    'GSGNNGSGNNG',
    'GGGNEGGGNEG',
    'GSGNEGGGNEG',
    '.GGGGLLPLL.',
    '...GGGGL...',
    '...GGGGL...',
    '...DD.DD...',
  ],
  frontHat: ['..RRRRRR.DD', 'HRRHHHHHDTD', 'HGGGSSSGGGG'],
  turnedHat: ['..RRRRR.DD.', 'HRRHHHHDTD.', 'HGGGGSSSGGG'],
  lid: ['G', 'D'],
  tail: {
    low: [[2, 9, 'T'], [1, 9, 'T'], [0, 8, 'T']],
    middle: [[2, 9, 'T'], [1, 8, 'T'], [0, 7, 'T']],
    high: [[2, 8, 'T'], [1, 7, 'T'], [0, 6, 'T']],
  },
  lying: [
    '...........GSGGS....',
    '..........GGSGGSG...',
    '..........GGSGGSGG..',
    '.........GGGGGGGGG..',
    '.DDD.DDDGGLLLLDDDD..',
  ],
  lyingTail: {
    low: [[18, 9, 'T'], [19, 8, 'T']],
    middle: [[18, 8, 'T'], [19, 7, 'T']],
    high: [[18, 7, 'T'], [19, 6, 'T']],
  },
}

const fox: Animal = {
  front: [
    'D.........D',
    'DD.......DD',
    'GGGGGGGGGGG',
    'GGNNGGGNNGG',
    'GGNEGGGENGG',
    'LGNEGGGENGL',
    '.LLLLPLLLL.',
    '...GLLLG...',
    '...GGLGG...',
    '...DD.DD...',
  ],
  turned: [
    'D........D.',
    'DD......DD.',
    'GGGGGGGGGGG',
    'GGGNNGGGNNG',
    'GGGNEGGGNEG',
    'GLGNEGGGNEL',
    '.GLLLLLPLL.',
    '...GGLLL...',
    '...GGGGL...',
    '...DD.DD...',
  ],
  frontHat: ['..RRRRRR..D', 'HRRHHHHH.DD', 'HGGGGGGGGGG'],
  turnedHat: ['..RRRRR..D.', 'HRRHHHH.DD.', 'HGGGGGGGGGG'],
  lid: ['G', 'D'],
  // A fluffy tail with a white tip
  tail: {
    low: [[2, 9, 'G'], [2, 8, 'G'], [1, 9, 'G'], [1, 8, 'G'], [0, 9, 'L'], [0, 8, 'L']],
    middle: [[2, 9, 'G'], [2, 8, 'G'], [1, 8, 'G'], [1, 7, 'G'], [0, 8, 'L'], [0, 7, 'L']],
    high: [[2, 9, 'G'], [2, 8, 'G'], [1, 8, 'G'], [1, 7, 'G'], [0, 7, 'L'], [0, 6, 'L']],
  },
  lying: [
    '...........GGGGG....',
    '..........GGGGGGG...',
    '..........GGGGGGGG..',
    '.........GGGGGGGGG..',
    '.DDD.DDDLLLLLLDDDD..',
  ],
  lyingTail: {
    low: [[18, 9, 'G'], [18, 8, 'G'], [19, 9, 'L'], [19, 8, 'L']],
    middle: [[18, 8, 'G'], [18, 7, 'G'], [19, 8, 'L'], [19, 7, 'L']],
    high: [[18, 8, 'G'], [18, 7, 'G'], [19, 7, 'L'], [19, 6, 'L']],
  },
}

const panda: Animal = {
  front: [
    '.DD.....DD.',
    '.DDGGGGGDD.',
    '.GGGGGGGGG.',
    'GGDDGGGDDGG',
    'GDNEGGGENDG',
    'GDNEGGGENDG',
    '.DDGGPGGDD.',
    '..DDDDDDD..',
    '..DGGGGGD..',
    '..DDD.DDD..',
  ],
  turned: [
    '.DD....DD..',
    '.DDGGGGDDG.',
    '.GGGGGGGGGG',
    'GGGDDGGGDDG',
    'GGDNEGGGNED',
    'GGDNEGGGNED',
    '.GDDGGPGGD.',
    '..DDDDDD...',
    '..DDGGGD...',
    '..DDD.DD...',
  ],
  frontHat: ['..RRRRRRDD.', 'HRRHHHHHDD.', 'HGGGGGGGGG.'],
  turnedHat: ['..RRRRRDD..', 'HRRHHHHDDG.', 'HGGGGGGGGGG'],
  lid: ['D', 'G'],
  tail: stub('G', 1),
  lying: [
    '...........DGGGG....',
    '..........DDDGGGG...',
    '..........DDDGGGGG..',
    '.........DDDGGGDDD..',
    '.DDD.DDDDDGGGGDDDD..',
  ],
  lyingTail: stub('G', 18),
}

const bunny: Animal = {
  front: [
    '..GG...GG..',
    '..GT...TG..',
    '.GGTGGGTGG.',
    '.GNNGGGNNG.',
    'GGNEGGGENGG',
    'GGNEGGGENGG',
    '.GLLLPLLLG.',
    '...GLLLG...',
    '..GGLLLGG..',
    '..LLL.LLL..',
  ],
  turned: [
    '..GG...GG..',
    '..GT...GT..',
    '.GGTGGGGTG.',
    '.GGNNGGGNN.',
    'GGGNEGGGNEG',
    'GGGNEGGGNEG',
    '.GGGGLLPLL.',
    '...GGGLL...',
    '..GGGGLL...',
    '..LLL.LL...',
  ],
  frontHat: ['..RRRR.GG..', 'HRRHHHHTG..', 'HGGGGGGTGG.'],
  turnedHat: ['..RRRR.GG..', 'HRRHHHHGT..', 'HGGGGGGGTG.'],
  lid: ['G', 'D'],
  tail: stub('L', 1),
  lying: [
    '...........GGGGG....',
    '..........GGGGGGG...',
    '..........GGGGGGGG..',
    '.........GGGGGGGGG..',
    '.LLL.LLLGGLLLLLLLL..',
  ],
  lyingTail: stub('L', 18),
}

const penguin: Animal = {
  front: [
    '...GGGGG...',
    '..GGGGGGG..',
    '.GGGGGGGGG.',
    'GGNNLGLNNGG',
    'GLNELLLENLG',
    'GLNELLLENLG',
    '.GLLPPPLLG.',
    '..GLLLLLG..',
    '..GLLLLLG..',
    '...PP.PP...',
  ],
  turned: [
    '...GGGGG...',
    '..GGGGGGG..',
    '.GGGGGGGGG.',
    'GGGNNLGLNNG',
    'GGLNELLLNEG',
    'GGLNELLLNEG',
    '.GGLLLPPP..',
    '..GGGLLL...',
    '..GGGLLL...',
    '...PP.PP...',
  ],
  frontHat: ['..RRRRRR...', 'HRRHHHHHG..', 'HGGGGGGGGG.'],
  turnedHat: ['..RRRRRR...', 'HRRHHHHHG..', 'HGGGGGGGGG.'],
  lid: ['L', 'D'],
  tail: stub('G'),
  lying: [
    '...........GGGG.....',
    '..........GGGGGG....',
    '..........DDDDGGG...',
    '.........GGDDDGGGG..',
    '..GG..LLLLLLLLLPPP..',
  ],
  lyingTail: stub('G', 18),
}

const deer: Animal = {
  front: [
    'O.O.....O.O',
    '.OO.....OO.',
    'DGGGGGGGGGD',
    '.GNNGSGNNG.',
    '.GNEGGGENG.',
    '.GNEGGGENG.',
    '..GLLPLLG..',
    '...GGLGG...',
    '...SGLGS...',
    '...DD.DD...',
  ],
  turned: [
    '.O.O....O.O',
    '..OO....OO.',
    'DDGGGGGGGGD',
    '.GGNNGSGNNG',
    '.GGNEGGGNEG',
    '.GGNEGGGNEG',
    '..GGGLLPLL.',
    '...GSGGL...',
    '...SGGGL...',
    '...DD.DD...',
  ],
  frontHat: ['O.OHRRRRO.O', '.OOHHHHHOO.', 'DGGGGGGGGGD'],
  turnedHat: ['.O.OHRRRO.O', '..OOHHHHOO.', 'DDGGGGGGGGD'],
  lid: ['G', 'D'],
  tail: stub('L'),
  lying: [
    '...........GSGGS....',
    '..........GGGSGGG...',
    '..........GSGGSGGG..',
    '.........GGGGGGGGG..',
    '.DDD.DDDGGLLLLDDDD..',
  ],
  lyingTail: stub('L', 18),
}

const owl: Animal = {
  front: [
    'D.........D',
    'DDGGGGGGGDD',
    'GGLLLGLLLGG',
    'GLNNLGLNNLG',
    'GLNELGLENLG',
    'GLNELPLENLG',
    '.GLLLPLLLG.',
    '.DGLSLSLGD.',
    '.DDSLSLSDD.',
    '...PP.PP...',
  ],
  turned: [
    'D........D.',
    'DDGGGGGGDD.',
    'GGGLLLGLLLG',
    'GGLNNLGLNNG',
    'GGLNELGLNEG',
    'GGLNELPLNEG',
    '.GGLLLPLLL.',
    '.DDGSLSL...',
    '.DDDLSLS...',
    '...PP.PP...',
  ],
  frontHat: ['..RRRRRR..D', 'HRRHHHHHGDD', 'HGLLLGLLLGG'],
  turnedHat: ['..RRRRR..D.', 'HRRHHHHGDD.', 'HGGLLLGLLLG'],
  lid: ['L', 'D'],
  tail: stub('D'),
  lying: [
    '...........DDDD.....',
    '..........DDGDDG....',
    '..........GDDGDDD...',
    '.........GGGDDGDDD..',
    '..PP..PPLSLSLSLDDD..',
  ],
  lyingTail: stub('D', 18),
}

export const ANIMALS = { cat, fox, panda, bunny, penguin, deer, owl }
