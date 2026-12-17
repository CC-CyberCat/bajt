# Байт и друзья · Bajt and friends

Пиксельный котёнок Байт и девять его друзей живут справа от строки ввода Claude Code: печатают, читают и машут лапой вслед за Claude. С 15 декабря по 1 января все надевают красные шапки.

*A pixel kitten named Bajt ("byte") and nine friends live beside your Claude Code prompt. They type, read and wave along with Claude, and wear red hats from December 15 to January 1.*

![Занятия · Activities](assets/activities.svg)

![Персонажи · Characters](assets/skins.svg)

## Установка · Install

В терминале, в строке ввода Claude Code · *at the prompt of a terminal session*:

```
/plugin install bajt --marketplace CC-CyberCat/bajt
```

Ответьте `y` на вопрос о добавлении источника и нажмите Enter, чтобы поставить для себя (user). · *Answer `y` to add the marketplace, then press Enter for the user scope.*

Из командной строки · *from a shell*:

```
claude plugin install bajt --marketplace CC-CyberCat/bajt
```

Нужен полноэкранный режим терминала: `"tui": "fullscreen"` в `~/.claude/settings.json`. Проверено на Claude Code 2.1.351. · *Needs the fullscreen terminal layout: `"tui": "fullscreen"` in `~/.claude/settings.json`. Tested on Claude Code 2.1.351.*

## Меню · Menu

| Команда · Command | Что делает · What it does |
| --- | --- |
| `/bajt` | меню с персонажами и шапкой · menu of characters and the hat |
| `/bajt fox` | сразу выбрать, можно по-русски: `/bajt искра` · pick one at once |
| `/bajt next` | следующий · the next one |
| `/bajt list` | список · list them |

В меню: цифры или Tab и Enter — выбрать, `h` — шапка (по праздникам, всегда, никогда), Esc — закрыть. Выбор запоминается для всех окон. · *In the menu: digits, or Tab and Enter, to pick; `h` for the hat (holidays, always, never); Esc to close. Your choice is kept across sessions.*

## Кто здесь живёт · Who lives here

Коты · *cats*: Байт `bajt`, Дымка `smoke`, Пряник `gingerbread`, Неон `neon`.

Другие звери · *others*: лис Искра `fox`, панда Бамбук `panda`, кролик Пушинка `bunny`, пингвин Льдинка `penguin`, олень Орешек `deer`, сова Луна `owl`.

## Чем они заняты · What they do

| Claude | Персонаж · Character |
| --- | --- |
| пишет код, запускает команды и агентов · writes code, runs commands and agents | стучит по ноутбуку · types on a laptop |
| читает, ищет · reads, searches | смотрит в экран · reads the screen |
| думает · thinks | рядом облачко с бегущими точками · a thought cloud with running dots |
| закончил · is done | машет лапой · waves |
| ждёт фоновую работу · waits for background work | спит, и ему снятся названия фоновых задач · sleeps and dreams of the running tasks |
| ждёт вас · needs you | машет лапой, рядом «!» · waves beside a "!" |

## Приватность · Privacy

Мод видит только название инструмента, который запускает Claude, и названия фоновых задач (их он показывает во сне на вашем экране), ничего не меняет в его работе и ничего не отправляет в сеть. На диске хранятся две настройки: персонаж и шапка. · *The mod looks only at the name of the tool Claude runs and the names of background tasks (shown in the dream on your own screen), changes nothing about the call and sends nothing over the network. It stores two settings: the character and the hat.*

## Разработка · Development

Фигуры — `hooks/animals.ts`, цвета — `hooks/skins.ts`, занятия — `hooks/sprite.ts`. · *Shapes, colors and activities.*

```
claude plugin test .
node --experimental-strip-types tools/preview.mjs
```

Все персонажи нарисованы для этого мода. Лицензия MIT. · *All characters are original to this mod. MIT license.*
