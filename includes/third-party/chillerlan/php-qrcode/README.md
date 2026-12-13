# chillerlan/php-qrcode 4.4.2, changed for Evcert

This copy of chillerlan/php-qrcode is the one Composer installs, with its namespaces renamed under Evcert\Vendor and the changes
below, so that it passes Plugin Check inside a WordPress plugin. The patches are in the plugin's repository, patches/composer
(https://github.com/wpbrasil/evcert), and docs/decisions/0107 says why each kind of change was made.

## Escapes exception messages and uses wp_is_writable() and wp_strip_all_tags() (Plugin Check)

chillerlan-php-qrcode.patch, files changed:

- src/QROptionsTrait.php
- src/Data/AlphaNum.php
- src/Data/Kanji.php
- src/Data/Number.php
- src/Data/QRDataAbstract.php
- src/Helpers/Polynomial.php
- src/Output/QRImage.php
- src/Output/QRMarkup.php
- src/Output/QROutputAbstract.php
