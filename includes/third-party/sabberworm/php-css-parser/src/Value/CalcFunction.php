<?php

declare(strict_types=1);

namespace Evcert\Vendor\Sabberworm\CSS\Value;

use Evcert\Vendor\Sabberworm\CSS\Parsing\ParserState;
use Evcert\Vendor\Sabberworm\CSS\Parsing\UnexpectedEOFException;
use Evcert\Vendor\Sabberworm\CSS\Parsing\UnexpectedTokenException;

class CalcFunction extends CSSFunction
{
    private const T_OPERAND = 1;
    private const T_OPERATOR = 2;

    /**
     * @throws UnexpectedTokenException
     * @throws UnexpectedEOFException
     *
     * @internal since V8.8.0
     */
    public static function parse(ParserState $parserState, bool $ignoreCase = false): CSSFunction
    {
        $operators = ['+', '-', '*', '/'];
        $function = $parserState->parseIdentifier();
        if ($parserState->peek() !== '(') {
            // Found ; or end of line before an opening bracket
            throw new UnexpectedTokenException('(', esc_html( $parserState->peek() ), 'literal', (int) ( $parserState->currentLine() ));
        } elseif ($function !== 'calc') {
            // Found invalid calc definition. Example calc (...
            throw new UnexpectedTokenException('calc', esc_html( $function ), 'literal', (int) ( $parserState->currentLine() ));
        }
        $parserState->consume('(');
        $calcRuleValueList = new CalcRuleValueList($parserState->currentLine());
        $list = new RuleValueList(',', $parserState->currentLine());
        $nestingLevel = 0;
        $lastComponentType = null;
        while (!$parserState->comes(')') || $nestingLevel > 0) {
            if ($parserState->isEnd() && $nestingLevel === 0) {
                break;
            }

            $parserState->consumeWhiteSpace();
            if ($parserState->comes('(')) {
                $nestingLevel++;
                $calcRuleValueList->addListComponent($parserState->consume(1));
                $parserState->consumeWhiteSpace();
                continue;
            } elseif ($parserState->comes(')')) {
                $nestingLevel--;
                $calcRuleValueList->addListComponent($parserState->consume(1));
                $parserState->consumeWhiteSpace();
                continue;
            }
            if ($lastComponentType !== CalcFunction::T_OPERAND) {
                $value = Value::parsePrimitiveValue($parserState);
                $calcRuleValueList->addListComponent($value);
                $lastComponentType = CalcFunction::T_OPERAND;
            } else {
                if (\in_array($parserState->peek(), $operators, true)) {
                    if (($parserState->comes('-') || $parserState->comes('+'))) {
                        $matchResultBefore = \preg_match('/\\s/', $parserState->peek(1, -1));
                        \assert(\is_int($matchResultBefore));
                        $matchResultAfter = \preg_match('/\\s/', $parserState->peek(1, 1));
                        \assert(\is_int($matchResultAfter));
                        if ($matchResultBefore !== 1 || $matchResultAfter !== 1) {
                            throw new UnexpectedTokenException(
                                esc_html( " {$parserState->peek()} " ),
                                esc_html( $parserState->peek(1, -1) . $parserState->peek(2) ),
                                'literal',
                                (int) ( $parserState->currentLine() )
                            );
                        }
                    }
                    $calcRuleValueList->addListComponent($parserState->consume(1));
                    $lastComponentType = CalcFunction::T_OPERATOR;
                } else {
                    throw new UnexpectedTokenException(
                        \sprintf(
                            'Next token was expected to be an operand of type %s. Instead "%s" was found.',
                            esc_html( \implode(', ', $operators) ),
                            esc_html( $parserState->peek() )
                        ),
                        '',
                        'custom',
                        (int) ( $parserState->currentLine() )
                    );
                }
            }
            $parserState->consumeWhiteSpace();
        }
        $list->addListComponent($calcRuleValueList);
        if (!$parserState->isEnd()) {
            $parserState->consume(')');
        }
        return new CalcFunction($function, $list, ',', $parserState->currentLine());
    }

    /**
     * @return array<string, bool|int|float|string|array<mixed>|null>
     *
     * @internal
     */
    public function getArrayRepresentation(): array
    {
        throw new \BadMethodCallException('`getArrayRepresentation` is not yet implemented for `' . self::class . '`');
    }
}
