# masterminds/html5 2.12.0, changed for Evcert

This copy of masterminds/html5 is the one Composer installs, with its namespaces renamed under Evcert\Vendor and the changes
below, so that it passes Plugin Check inside a WordPress plugin. The patches are in the plugin's repository, patches/composer
(https://github.com/wpbrasil/evcert), and docs/decisions/0107 says why each kind of change was made.

## Says why the stream functions and two silenced deprecations stay as they are (Plugin Check)

masterminds-html5.patch, files changed:

- src/HTML5.php
- src/HTML5/Parser/Scanner.php
- src/HTML5/Parser/Tokenizer.php
- src/HTML5/Serializer/OutputRules.php
