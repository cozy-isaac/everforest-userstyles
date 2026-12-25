# Contributing

You need Node.js 22 or later. Run `npm install` first.

| Command                  | What it does                                                                            |
| ------------------------ | --------------------------------------------------------------------------------------- |
| `npm run check`          | Checks and compiles every style with every theme                                        |
| `npm run build`          | Creates copies in `dist/` that you can paste into Stylus to test changes before pushing |
| `npm run check:upstream` | Reports changes to the Everforest palette or a site's color variables                   |

- **New site:** copy `template/everforest.user.less` into `styles/<site>/` and replace every `SITE`. If the site has its own color variables, add `upstream/<site>.json` so changes get reported.
- **Colors:** use the variables in [`lib/v1.less`](lib/v1.less), never hex codes.
- **Site variables first:** set a site's own color variables where it has them. Class names change more often.
- **Releases:** raise `@version` whenever a style changes, or Stylus won't offer the update.
- **Library changes:** Stylus loads the library when it compiles a style, so raise `@version` on every affected style to get the change to everyone.
