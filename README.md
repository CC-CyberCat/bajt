<div align="center">

# bajt

**Pixel pets that live beside your Claude Code prompt**

![A session in Claude Code: the kitten waits, thinks, reads, types, waves and falls asleep, then all ten characters wave](assets/demo.gif)

```
/plugin install bajt --marketplace CC-CyberCat/bajt
```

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

Cats: Bajt `bajt`, Smoke `smoke`, Gingerbread `gingerbread`, Neon `neon`. Others: Spark `fox`, Bamboo `panda`, Fluffy `bunny`, Icy `penguin`, Hazel `deer`, Luna `owl`.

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
