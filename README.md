<div align="center">

# bajt

**Pixel pets that live beside your Claude Code prompt**

![A session in Claude Code: the kitten waits, thinks, reads, types, waves and falls asleep, then all ten characters wave](assets/demo.gif)

```
/plugin install bajt --marketplace CC-CyberCat/bajt
```

[English](#install) · [Русский](#по-русски)

</div>

Bajt ("byte") is a kitten. It thinks when Claude thinks, types when Claude writes code, waves when Claude needs you and sleeps while background tasks run. Nine friends can take its place: a fox, a panda, an owl and more. Free, MIT license.

*The animation above is drawn from the plugin's own frames; the session text is an example.*

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install bajt --marketplace CC-CyberCat/bajt
```

Answer `y` to add the marketplace, then press Enter for the user scope.

Or from a shell:

```
claude plugin install bajt --marketplace CC-CyberCat/bajt
```

Bajt needs the fullscreen terminal layout. Set it in `~/.claude/settings.json`:

```json
{ "tui": "fullscreen" }
```

Then open a new session. Used on Claude Code 2.1.351; installation and tests also checked on 2.1.358.

To update: `claude plugin marketplace update bajt`, then `claude plugin update bajt@bajt`. To remove: `claude plugin uninstall bajt@bajt`.

## What they do

![Activities](assets/activities.svg)

| Claude | Your pet |
| --- | --- |
| thinks | a thought cloud with running dots |
| reads, searches | watches the screen |
| writes code, runs commands and agents | types on a laptop |
| needs you | waves beside a "!" |
| is done | waves |
| waits for background work | sleeps and dreams of the running tasks |

## Choose a character

![Characters](assets/skins.svg)

| Command | What it does |
| --- | --- |
| `/bajt` | open the menu |
| `/bajt fox` | pick one at once |
| `/bajt next` | switch to the next one |
| `/bajt list` | list them all |

Cats: `bajt`, `smoke`, `gingerbread`, `neon`. Others: `fox`, `panda`, `bunny`, `penguin`, `deer`, `owl`.

In the menu, press a digit, or Tab and Enter, to pick. Press `h` for the hat and Esc to close. Your choice is kept across sessions.

**Red hats:** everyone wears one from December 15 to January 1. Press `h` in the menu to switch between holidays, always and never.

## Privacy

- Reads: whether Claude is working or waiting, the name of the tool it runs, and the names of background tasks (shown in the dream, on your own screen).
- Stores: two settings, the character and the hat.
- Sends nothing over the network, runs no commands and changes nothing in Claude's work.

## Development

Shapes are in `hooks/animals.ts`, colors in `hooks/skins.ts`, activities in `hooks/sprite.ts`.

```
claude plugin test .
node --experimental-strip-types tools/preview.mjs
```

Found a bug or have an idea? [Open an issue](https://github.com/CC-CyberCat/bajt/issues).

All characters are original to this plugin. [MIT license](LICENSE).

---

## По-русски

Байт – пиксельный котёнок, который живёт справа от строки ввода Claude Code. Он думает, когда думает Claude, стучит по ноутбуку, когда Claude пишет код, машет лапой, когда Claude ждёт вас, и спит, пока идут фоновые задачи. Вместо него можно позвать любого из девяти друзей. Бесплатно, лицензия MIT.

### Установка

В терминале, в строке ввода Claude Code:

```
/plugin install bajt --marketplace CC-CyberCat/bajt
```

Ответьте `y` на вопрос о добавлении источника и нажмите Enter, чтобы поставить для себя (user).

Или из командной строки:

```
claude plugin install bajt --marketplace CC-CyberCat/bajt
```

Нужен полноэкранный режим терминала: `"tui": "fullscreen"` в `~/.claude/settings.json`. Затем откройте новую сессию. Работает на Claude Code 2.1.351; установка и тесты проверены и на 2.1.358.

Обновить: `claude plugin marketplace update bajt`, затем `claude plugin update bajt@bajt`. Удалить: `claude plugin uninstall bajt@bajt`.

### Чем они заняты

| Claude | Персонаж |
| --- | --- |
| думает | рядом облачко с бегущими точками |
| читает, ищет | смотрит в экран |
| пишет код, запускает команды и агентов | стучит по ноутбуку |
| ждёт вас | машет лапой, рядом «!» |
| закончил | машет лапой |
| ждёт фоновую работу | спит, и ему снятся названия задач |

### Персонажи и меню

| Команда | Что делает |
| --- | --- |
| `/bajt` | меню с персонажами и шапкой |
| `/bajt fox` | сразу выбрать, можно по-русски: `/bajt искра` |
| `/bajt next` | следующий |
| `/bajt list` | список |

Коты: Байт `bajt`, Дымка `smoke`, Пряник `gingerbread`, Неон `neon`. Другие звери: лис Искра `fox`, панда Бамбук `panda`, кролик Пушинка `bunny`, пингвин Льдинка `penguin`, олень Орешек `deer`, сова Луна `owl`.

В меню: цифры или Tab и Enter – выбрать, `h` – шапка, Esc – закрыть. Выбор запоминается для всех окон.

**Красные шапки** все надевают с 15 декабря по 1 января. Клавиша `h` в меню переключает: по праздникам, всегда, никогда.

### Приватность

Плагин видит, работает Claude или ждёт, название инструмента, который он запускает, и названия фоновых задач (их он показывает во сне на вашем экране). На диске хранятся две настройки: персонаж и шапка. В сеть ничего не отправляется, команды не запускаются, работа Claude не меняется.

Ошибка или идея? [Напишите в Issues](https://github.com/CC-CyberCat/bajt/issues).
