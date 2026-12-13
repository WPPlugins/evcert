<?php

declare(strict_types=1);

namespace Evcert\Vendor\Sabberworm\CSS\RuleSet;

// Opened directly, it does nothing; Composer's autoloader (development, tests) loads it before WordPress for its alias.
if ( ! defined( 'ABSPATH' ) ) {
    if ( ! \class_exists( \Composer\Autoload\ClassLoader::class, false ) ) {
        exit;
    }
}

// @phpstan-ignore function.impossibleType
if (!\class_exists(RuleContainer::class, false) && !\interface_exists(RuleContainer::class, false)) {
    \class_alias(DeclarationList::class, RuleContainer::class);
    // The test is expected to evaluate to false,
    // but allows for the deprecation notice to be picked up by IDEs like PHPStorm.
    // @phpstan-ignore function.impossibleType, booleanNot.alwaysTrue, booleanAnd.alwaysTrue
    if (!\class_exists(RuleContainer::class, false) && !\interface_exists(RuleContainer::class, false)) {
        /**
         * @deprecated in v9.2, will be removed in v10.0.  Use `DeclarationList` instead, which is a direct replacement.
         */
        interface RuleContainer {}
    }
}
