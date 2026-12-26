<div align="center">

# Everforest userstyles

The cozy green [Everforest](https://github.com/sainnhe/everforest) color scheme, for the websites you use every day.

<img src="styles/searxng/preview.webp" width="800" alt="SearXNG search results, half in Everforest's light theme and half in its dark theme">

</div>

## Install

1. Add [Stylus](https://github.com/openstyles/stylus) to your browser.
2. Click a link below, then click **Install style**.

| Site                                               |                                                                                                                 |                                        |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| [Lemmy](https://github.com/LemmyNet/lemmy-ui)      | [**Install**](https://github.com/cozy-isaac/everforest-userstyles/raw/main/styles/lemmy/everforest.user.less)   | [Preview](styles/lemmy/preview.webp)   |
| [Nitter](https://codeberg.org/shitter/shitter)     | [**Install**](https://github.com/cozy-isaac/everforest-userstyles/raw/main/styles/nitter/everforest.user.less)  | [Preview](styles/nitter/preview.webp)  |
| [Proton](https://github.com/ProtonMail/WebClients) | [**Install**](https://github.com/cozy-isaac/everforest-userstyles/raw/main/styles/proton/everforest.user.less)  | [Preview](styles/proton/preview.webp)  |
| [Redlib](https://github.com/redlib-org/redlib)     | [**Install**](https://github.com/cozy-isaac/everforest-userstyles/raw/main/styles/redlib/everforest.user.less)  | [Preview](styles/redlib/preview.webp)  |
| [SearXNG](https://github.com/searxng/searxng)      | [**Install**](https://github.com/cozy-isaac/everforest-userstyles/raw/main/styles/searxng/everforest.user.less) | [Preview](styles/searxng/preview.webp) |

More sites are on the way. Each one is added once it's been updated and tested.

**Using Kagi?** [Kagi Themes](https://github.com/cozy-isaac/kagi-themes) has Everforest and other color schemes for Kagi Search and Assistant.

**Proton is one style for many apps:** Mail, Calendar, Drive, Docs, Sheets, Translate, Pass, Wallet, Lumo and your account pages. That's a lot of screens and not all of them have been checked, so please [open an issue](https://github.com/cozy-isaac/everforest-userstyles/issues) if you find one that looks off. A few things to know:

- Formatted emails and the email editor stay white, as Proton designed them.
- Docs and Sheets have a **Theme** option of their own, which starts out light.
- Spreadsheet cells keep Proton's colors, and Proton Meet isn't covered.

**Lemmy has only been tested without an account.** Pages you need to log in for, such as settings, your inbox and the post editor, may have colors that look off. If you find one, please [open an issue](https://github.com/cozy-isaac/everforest-userstyles/issues).

## Pick your themes

<img src="assets/themes.svg" width="800" alt="The six Everforest themes: light and dark, each in soft, medium and hard contrast">

Click the gear next to a style in Stylus, then choose one theme for light mode and one for dark mode.

**Light or dark** is automatic by default: styles follow the site's own setting where they can, and your browser's everywhere else. If you always get the light theme, choose **Always dark**. Firefox with `privacy.resistFingerprinting` turned on, and browsers based on it such as LibreWolf, tell every site you prefer light.

## Use it on another server

Lemmy, Nitter, Redlib and SearXNG run on many domains, and only some are included. To add yours, open the style's settings in Stylus and add it under **Custom included sites**, for example `*://searxng.example.com/*`.

## Something look wrong?

Sites change, and styles break. [Open an issue](https://github.com/cozy-isaac/everforest-userstyles/issues) with the site, the page and a screenshot if you can. To fix it yourself or add a site, see [Contributing](CONTRIBUTING.md).

## Thanks to

- [sainnhe](https://github.com/sainnhe) for creating [Everforest](https://github.com/sainnhe/everforest)
- [Catppuccin userstyles](https://github.com/catppuccin/userstyles), which inspired how this project is set up

## License

[MIT](LICENSE). See [third-party notices](THIRD_PARTY_NOTICES.md) for the projects this builds on.
