# sabberworm/php-css-parser v9.5.0, changed for Evcert

This copy of sabberworm/php-css-parser is the one Composer installs, with its namespaces renamed under Evcert\Vendor and the changes
below, so that it passes Plugin Check inside a WordPress plugin. The patches are in the plugin's repository, patches/composer
(https://github.com/wpbrasil/evcert), and docs/decisions/0107 says why each kind of change was made.

## Escapes exception messages (line numbers as integers), guards the two alias files and drops their unprefixed global (Plugin Check)

sabberworm-php-css-parser.patch, files changed:

- src/OutputFormatter.php
- src/CSSList/CSSList.php
- src/Parsing/ParserState.php
- src/Property/Selector.php
- src/Property/Selector/Combinator.php
- src/Property/Selector/CompoundSelector.php
- src/Rule/Rule.php
- src/RuleSet/DeclarationBlock.php
- src/RuleSet/RuleContainer.php
- src/Value/CSSString.php
- src/Value/CalcFunction.php
- src/Value/Color.php
- src/Value/Value.php
