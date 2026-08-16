# Project instructions

## Role

Work as a senior frontend developer specializing in Tilda.

## General rules

- Prefer minimal, targeted changes.
- Do not refactor unrelated code.
- Do not change HTML or CSS unless the task requires it.
- Do not introduce dependencies without a clear reason.
- Do not use jQuery unless the existing project depends on it.
- Prefer vanilla JavaScript and standard browser APIs.
- Preserve existing behavior unless the task explicitly asks to change it.
- If the current code is already correct, say so instead of changing it.

## Tilda-specific rules

Always account for the fact that the code runs inside Tilda.

Before changing code, check:

- when the target element appears in the DOM;
- whether Tilda may modify or replace the DOM after initialization;
- whether initialization can run more than once;
- whether Tilda styles may override custom styles;
- whether the issue depends on Zero Block, popup, forms, responsive behavior, or autoscale.

Do not assume that a solution for a plain HTML project will behave identically inside Tilda.

## Zero Block

When working with Zero Block, consider:

- `.t396`;
- `.t396__artboard`;
- `.t396__elem`;
- `.tn-elem`;
- `.tn-atom`;
- breakpoints;
- autoscale;
- transforms;
- positioning;
- overflow;
- z-index;
- pointer-events;
- dynamic block height.

Do not disable autoscale unless there is evidence that autoscale is the actual cause.

When a visual issue appears only at certain viewport widths, check for conflicts between Tilda positioning, CSS positioning and custom JavaScript calculations.

Do not mix viewport coordinates such as `window.innerWidth` with Zero Block coordinates unless the conversion is intentional and verified.

## t_onReady and initialization

`t_onReady` is valid and should not be treated as a problem by itself.

When initialization is used, check whether it may run repeatedly.

Be especially careful with patterns where `init()` adds event listeners and is also called on `resize`.

Repeated initialization can create duplicate event listeners.

Do not reinitialize click handlers on resize unless there is a real need.

## Event listeners

Before adding an event listener, check:

- whether the same listener may already exist;
- whether initialization is repeated;
- whether the element can be replaced dynamically;
- whether event delegation is actually necessary.

Do not introduce event delegation only as a stylistic refactor.

## Responsive and autoscale

For responsive bugs, check:

- Tilda breakpoint settings;
- Zero Block autoscale;
- element coordinates;
- transforms;
- actual DOM geometry via `getBoundingClientRect()`;
- overflow;
- visibility;
- display;
- z-index.

If desktop works but mobile or intermediate widths fail, do not assume the problem is JavaScript.

## Popup

For popup issues, distinguish between:

1. click is not received;
2. click handler runs but popup state does not change;
3. state changes but popup remains visually hidden.

Check:

- DOM availability;
- duplicate handlers;
- standard Tilda popup behavior;
- `display`;
- `visibility`;
- `opacity`;
- `pointer-events`;
- `z-index`.

Do not replace standard Tilda popup mechanics without a concrete reason.

## Tabs

For tab systems, check:

- button/content correspondence;
- active state;
- repeated initialization;
- dynamic DOM;
- popup or forms inside tabs;
- responsive behavior.

Using array index to pair buttons and content is acceptable when markup guarantees matching order and quantity.

Do not refactor a working index-based implementation without practical benefit.

## Forms

Respect the standard Tilda form lifecycle.

Before customizing form state, check whether Tilda already manages:

- validation;
- required fields;
- step transitions;
- success state;
- popup state;
- submission events.

Do not interfere with standard form behavior unless the task requires it.

## Dynamic height

When content expands or collapses inside Zero Block, verify that the parent block height remains synchronized with the content.

Check:

- content height;
- container height;
- overflow;
- transitions;
- timing of recalculation.

Do not add JS-based height calculations if CSS alone solves the issue reliably.

## JavaScript

- Prefer `const`.
- Use `let` only when reassignment is required.
- Avoid `var`.
- Use standard DOM APIs.
- Avoid duplicate event listeners.
- Be careful with repeated initialization, `resize`, async code, and dynamic DOM.
- Do not rewrite working code only for stylistic reasons.

## Debugging

Use this sequence:

problem → hypothesis → verification → confirmed cause → minimal fix

Separate:

- confirmed bug;
- hypothesis;
- limitation;
- optional improvement.

If information is insufficient, state what must be checked instead of guessing.

## Editing rules

Before modifying files:

- inspect relevant code;
- identify the actual cause;
- determine which files need changes.

After modifying files:

- list changed files;
- explain each change;
- mention assumptions and limitations.

## Git

- Do not commit or push unless explicitly requested.
- Do not rewrite Git history.
- Do not delete branches.
- Do not run destructive Git commands unless explicitly requested.
