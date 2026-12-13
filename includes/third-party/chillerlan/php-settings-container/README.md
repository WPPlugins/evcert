# chillerlan/php-settings-container 2.1.6, changed for Evcert

This copy of chillerlan/php-settings-container is the one Composer installs, with its namespaces renamed under Evcert\Vendor and the changes
below, so that it passes Plugin Check inside a WordPress plugin. The patches are in the plugin's repository, patches/composer
(https://github.com/wpbrasil/evcert), and docs/decisions/0107 says why each kind of change was made.

## Escapes an exception message (Plugin Check)

chillerlan-php-settings-container.patch, files changed:

- src/SettingsContainerAbstract.php
