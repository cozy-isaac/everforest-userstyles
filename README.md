# Everforest userstyles

The [Everforest](https://github.com/sainnhe/everforest) color scheme for websites, in light and dark variants with soft, medium and hard contrast.

## Install

1. Add [Stylus](https://github.com/openstyles/stylus) to your browser.
2. Click a link below, then click **Install style**.

| Site | |
|---|---|
| SearXNG | [Install](https://github.com/cozy-isaac/everforest-userstyles/raw/main/styles/searxng/everforest.user.less) |

More sites are on the way.

## Choose your colors

Click the gear next to a style in Stylus. You pick one theme for light mode and one for dark mode.

**Light or dark** is automatic by default: styles follow the site's own setting where they can, and your browser's everywhere else. If you always get the light theme, choose **Always dark**. Firefox with `privacy.resistFingerprinting` turned on, and browsers based on it such as LibreWolf, tell every site you prefer light.

## Use it on another server

SearXNG runs on many domains, and only some are included. To add yours, open the style's settings in Stylus and add it under **Custom included sites**, for example `*://searxng.example.com/*`.

## Contributing

You need Node.js 22 or later. Run `npm install` first.

| Command | What it does |
|---|---|
| `npm run check` | Checks and compiles every style with every theme |
| `npm run build` | Creates copies in `dist/` that you can paste into Stylus to test changes before pushing |
| `npm run check:upstream` | Reports changes to the Everforest palette or a site's color variables |

- **New site:** copy `template/everforest.user.less` into `styles/<site>/` and replace every `SITE`. If the site has its own color variables, add `upstream/<site>.json` so changes get reported.
- **Colors:** use the variables in [`lib/v1.less`](lib/v1.less), never hex codes.
- **Site variables first:** set a site's own color variables where it has them. Class names change more often.
- **Releases:** raise `@version` whenever a style changes, or Stylus won't offer the update.
- **Library changes:** Stylus loads the library when it compiles a style, so raise `@version` on every affected style to get the change to everyone.

## License

[MIT](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) for the projects this builds on.
