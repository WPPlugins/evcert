# dompdf/php-svg-lib 1.0.2, changed for Evcert

This copy of dompdf/php-svg-lib is the one Composer installs, with its namespaces renamed under Evcert\Vendor and the changes
below, so that it passes Plugin Check inside a WordPress plugin. The patches are in the plugin's repository, patches/composer
(https://github.com/wpbrasil/evcert), and docs/decisions/0107 says why each kind of change was made.

## Escapes exception messages and debug output, and says why the PDF stream stays as it is (Plugin Check)

dompdf-php-svg-lib.patch, files changed:

- src/Svg/Surface/CPdf.php
- src/Svg/Surface/SurfacePDFLib.php
