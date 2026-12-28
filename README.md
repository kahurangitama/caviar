<a href="https://kahurangitama.github.io/caviar/"><img src="web/banner.png" width="100%" alt="Caviar: small signed apps for phones with real buttons. A tin of red caviar with an app icon in each large egg"></a>

# Caviar

The app store of [LOSOS'](https://github.com/kahurangitama/losos), an operating system for SC6531E phones.

**[Browse the apps](https://kahurangitama.github.io/caviar/)** &nbsp;·&nbsp; **[Українською](https://kahurangitama.github.io/caviar/?lang=uk)** &nbsp;·&nbsp; **[Make an app](https://github.com/kahurangitama/losos/blob/main/docs/dist/SYSTEM_API.ai.md)** &nbsp;·&nbsp; **[Report a problem](https://github.com/kahurangitama/losos/issues)**

## What is inside

| | | |
|---|---|---|
| **Games** | <a href="https://kahurangitama.github.io/caviar/#app-ember"><img src="web/icons/ember.png" width="48" height="48" alt="Emberdeep" title="Emberdeep"></a> <a href="https://kahurangitama.github.io/caviar/#app-gb"><img src="web/icons/gb.png" width="48" height="48" alt="Game Boy" title="Game Boy"></a> <a href="https://kahurangitama.github.io/caviar/#app-nes"><img src="web/icons/nes.png" width="48" height="48" alt="NES" title="NES"></a> <a href="https://kahurangitama.github.io/caviar/#app-racer"><img src="web/icons/racer.png" width="48" height="48" alt="Racer" title="Racer"></a> <a href="https://kahurangitama.github.io/caviar/#app-kingdoms"><img src="web/icons/kingdoms.png" width="48" height="48" alt="Tiny Kingdoms" title="Tiny Kingdoms"></a> | Emberdeep, Game Boy, NES, Racer, Tiny Kingdoms |
| **Media** | <a href="https://kahurangitama.github.io/caviar/#app-camera"><img src="web/icons/camera.png" width="48" height="48" alt="Camera" title="Camera"></a> <a href="https://kahurangitama.github.io/caviar/#app-gallery"><img src="web/icons/gallery.png" width="48" height="48" alt="Gallery" title="Gallery"></a> <a href="https://kahurangitama.github.io/caviar/#app-music"><img src="web/icons/music.png" width="48" height="48" alt="Music" title="Music"></a> <a href="https://kahurangitama.github.io/caviar/#app-video"><img src="web/icons/video.png" width="48" height="48" alt="Video" title="Video"></a> <a href="https://kahurangitama.github.io/caviar/#app-recorder"><img src="web/icons/recorder.png" width="48" height="48" alt="Диктофон" title="Диктофон"></a> <a href="https://kahurangitama.github.io/caviar/#app-radio"><img src="web/icons/radio.png" width="48" height="48" alt="Радіо" title="Радіо"></a> | Camera, Gallery, Music, Video, Диктофон, Радіо |
| **Office** | <a href="https://kahurangitama.github.io/caviar/#app-books"><img src="web/icons/books.png" width="48" height="48" alt="Books" title="Books"></a> <a href="https://kahurangitama.github.io/caviar/#app-calculator"><img src="web/icons/calculator.png" width="48" height="48" alt="Calculator" title="Calculator"></a> <a href="https://kahurangitama.github.io/caviar/#app-calendar"><img src="web/icons/calendar.png" width="48" height="48" alt="Calendar" title="Calendar"></a> <a href="https://kahurangitama.github.io/caviar/#app-clock"><img src="web/icons/clock.png" width="48" height="48" alt="Clock" title="Clock"></a> | Books, Calculator, Calendar, Clock |
| **Tools** | <a href="https://kahurangitama.github.io/caviar/#app-files"><img src="web/icons/files.png" width="48" height="48" alt="Files" title="Files"></a> <a href="https://kahurangitama.github.io/caviar/#app-keys"><img src="web/icons/keys.png" width="48" height="48" alt="Keys" title="Keys"></a> | Files, Keys |
| **Internet** | <a href="https://kahurangitama.github.io/caviar/#app-browser"><img src="web/icons/browser.png" width="48" height="48" alt="Browser" title="Browser"></a> <a href="https://kahurangitama.github.io/caviar/#app-mail"><img src="web/icons/mail.png" width="48" height="48" alt="Mail" title="Mail"></a> | Browser, Mail |
| **Other** | <a href="https://kahurangitama.github.io/caviar/#app-demo3d"><img src="web/icons/demo3d.png" width="48" height="48" alt="3D Demo" title="3D Demo"></a> | 3D Demo |
| **Extensions** | <a href="https://kahurangitama.github.io/caviar/#app-input-en"><img src="web/icons/input-en.png" width="48" height="48" alt="English T9" title="English T9"></a> <a href="https://kahurangitama.github.io/caviar/#app-wallpapers"><img src="web/icons/wallpapers.png" width="48" height="48" alt="Live wallpapers" title="Live wallpapers"></a> <a href="https://kahurangitama.github.io/caviar/#app-lang-uk"><img src="web/icons/lang-uk.png" width="48" height="48" alt="Українська" title="Українська"></a> <a href="https://kahurangitama.github.io/caviar/#app-input-uk"><img src="web/icons/input-uk.png" width="48" height="48" alt="Українська T9" title="Українська T9"></a> | English T9, Live wallpapers, Українська, Українська T9 |

Click an icon for pictures, size, permissions and the download.

## Install

- **On the phone:** open Caviar in the menu, pick an app and choose Install. The phone checks the signature before it installs a package.
- **With the memory card:** download a `.cvr` file and copy it to the folder `apps` on the card. Languages, T9 and wallpapers go to `ext`. The phone does not check the signature of files copied by hand.

## What the files are

| Path | For |
|---|---|
| `2/` | LOSOS' 0.9.3 and later: lists `en.txt` and `uk.txt`, `icons.bin`, packages in `apps`, pictures in `media` |
| `en.txt`, `uk.txt`, `icons.bin`, `apps/` | the same for older systems, without categories and pictures |
| `index.html`, `web/` | the [web page](https://kahurangitama.github.io/caviar/) |

Phones read these addresses, so do not move or rename anything outside `web/`. The page reads the lists and pictures of `2/` itself: publish an app, and the page shows it. Only the table above is made by hand.

To look at the page on a computer, run `python3 -m http.server` in this folder and open `http://localhost:8000`.

## Licences

The words of the T9 extensions come from [FrequencyWords](https://github.com/hermitdave/FrequencyWords) (CC BY-SA 4.0) and the dictionaries of LibreOffice (Ukrainian: MPL 1.1). The lettering of the page is [Exo 2](https://github.com/googlefonts/Exo-2.0) ([OFL](web/exo2-OFL.txt)).
