# Caviar Store

Apps for [LosOS](https://github.com/kahurangitama/losos), an operating system for SC6531E phones. The phone reads this folder over HTTPS; there is nothing here to install by hand unless you want to: copy a `.cvr` from `apps` to `/apps` on the SD card.

`en.txt` and `uk.txt` are the lists, `icons.bin` holds their icons. Every package is signed, and the phone checks the signature before it installs one.

`2/` is the same for LosOS 0.9.3 and later: apps and extensions (languages, T9, wallpapers), with categories, displays and pictures in `media`. By hand, extensions go to `/ext` on the card.

The words of the T9 extensions come from [FrequencyWords](https://github.com/hermitdave/FrequencyWords) (CC BY-SA 4.0) and the dictionaries of LibreOffice (Ukrainian: MPL 1.1).
