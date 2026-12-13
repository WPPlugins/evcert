# dompdf/dompdf v3.1.6, changed for Evcert

This copy of dompdf/dompdf is the one Composer installs, with its namespaces renamed under Evcert\Vendor and the changes
below, so that it passes Plugin Check inside a WordPress plugin. The patches are in the plugin's repository, patches/composer
(https://github.com/wpbrasil/evcert), and docs/decisions/0107 says why each kind of change was made.

## Escapes exception messages and debug output, guards the files that run code when loaded, and says why the PDF stream and dompdf's own globals stay as they are (Plugin Check)

dompdf-dompdf.patch, files changed:

- lib/Cpdf.php
- src/Cellmap.php
- src/Dompdf.php
- src/Helpers.php
- src/Renderer.php
- src/Adapter/CPDF.php
- src/Adapter/GD.php
- src/Adapter/PDFLib.php
- src/Css/Style.php
- src/Css/Stylesheet.php
- src/FrameDecorator/Image.php
- src/FrameReflower/Image.php
- src/Image/Cache.php
- src/Renderer/AbstractRenderer.php
