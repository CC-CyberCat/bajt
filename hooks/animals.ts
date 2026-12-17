// Фигуры зверей: 11 точек в ширину, 10 в высоту. Буквы — роли цветов (skins.ts).
// Глаза у всех в рядах 3–5 и на одних местах, поэтому занятия общие для всех.
// Рисунок смотрит вправо, на экране он отражается.
type Ten = readonly [string, string, string, string, string, string, string, string, string, string]
type Three = readonly [string, string, string]
export type Pixel = readonly [x: number, y: number, color: string]
type Swing = Record<'low' | 'middle' | 'high', readonly Pixel[]>

export type Animal = {
  front: Ten
  turned: Ten
  // Шапка заменяет три верхних ряда: колпак с помпоном свисает на одно ухо
  frontHat: Three
  turnedHat: Three
  // Закрытые глаза: чем залить глаз и каким цветом черта века
  lid: readonly [fill: string, line: string]
  tail: Swing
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
  // Пышный хвост с белым концом
  tail: {
    low: [[2, 9, 'G'], [2, 8, 'G'], [1, 9, 'G'], [1, 8, 'G'], [0, 9, 'L'], [0, 8, 'L']],
    middle: [[2, 9, 'G'], [2, 8, 'G'], [1, 8, 'G'], [1, 7, 'G'], [0, 8, 'L'], [0, 7, 'L']],
    high: [[2, 9, 'G'], [2, 8, 'G'], [1, 8, 'G'], [1, 7, 'G'], [0, 7, 'L'], [0, 6, 'L']],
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
}

export const ANIMALS = { cat, fox, panda, bunny, penguin, deer, owl }
