# dompdf/php-font-lib 1.0.2, changed for Evcert

This copy of dompdf/php-font-lib is the one Composer installs, with its namespaces renamed under Evcert\Vendor and the changes
below, so that it passes Plugin Check inside a WordPress plugin. The patches are in the plugin's repository, patches/composer
(https://github.com/wpbrasil/evcert), and docs/decisions/0107 says why each kind of change was made.

## Finds the font type wherever the namespace starts (it broke under the plugin's prefix), and escapes exception messages and debug output (Plugin Check)

dompdf-php-font-lib.patch, files changed:

- src/FontLib/AdobeFontMetrics.php
- src/FontLib/Font.php
- src/FontLib/EOT/Header.php
- src/FontLib/Table/Type/head.php
- src/FontLib/TrueType/File.php
