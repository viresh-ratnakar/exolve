# Changelog

### Minor Version: Exolve v1.75.4: December 24, 2026

- Support appending `+` immediately after a clue's enum (e.g., `(5,5)+`) to
  count shared cells twice in linked clues (both when a linked clue loops back
  to its starting cell and when one linked light ends on the same cell where
  the next starts), so the combined enumeration, word-end/hyphen markers, and
  displayed solution include the shared letter in both constituent lights. The
  `+` modifier is not rendered to solvers (and can be combined with `*`).

### Minor Version: Exolve v1.75.3: December 21, 2026

- Zoom out the "Print crossword as HTML" modal content to fit the screen width
  on phones in portrait mode, while keeping the copy/close action buttons and
  copied HTML full-size.

### Minor Version: Exolve v1.75.2: December 20, 2026

- Add a clipboard copy button (📋) to the left of the close button in the
  "Print crossword as HTML" modal panel to copy the print-formatted crossword
  HTML with one click (clearing the selection and flashing opacity briefly for
  feedback, like "Copy notes").
- Render the Print-as-HTML modal action buttons as a zero-height sticky overlay
  so they do not expand margins or stretch the underlying crossword layout.

### Minor Version: Exolve v1.75.1: December 20, 2026

- Fix DOM order of clue columns in `printTwoColumns()` and
  `printThreeColumns()` so extra clue columns (`printed-clues-1`,
  `printed-clues-2`) precede `#<prefix>-clues` in natural reading order
  (Across before Down).
- In `printCrosswordAsHtml()`, replace the CSS Grid wrapper with an HTML
  `<table>` layout (with inline styles) so multi-column layouts survive
  copy-pasting into email clients and rich-text editors (and still fall back
  in natural Grid → Across → Down order if flattened).

### Version: Exolve v1.75: December 19, 2026

- Add a "Print crossword as HTML" button (between "Print crossword" and
  "Print page") that renders non-interactive print-formatted HTML (respecting
  all printing options) inside a dismissible modal panel (click outside, press
  Escape, or click close) for easy copying and pasting into docs, emails, etc.
  `Ctrl+A`/`Cmd+A` selects only the modal's print-formatted content, and the
  grid SVG is rendered as a high-DPI PNG image so it pastes reliably into
  rich-text docs and emails.
- Replace "Print grid to SVG file:" (`printGridSvg()`) with "Print grid to
  image file:" (`printGridImg(format)`), adding a `.png`/`.svg` format selector
  defaulting to `.png` (while keeping `saveGridSvgFile()` for compatibility).

### Minor Version: Exolve v1.74.11: December 19, 2026

- Add "Solution + concise anno + def" option to the anno printing mode menu.
- Add a trailing period after the definition in both "Solution + anno + def"
  and "Solution + concise anno + def" printing modes.
- Add `exolve-test-all.html` and `exolve-test-common.js` to run all
  `test-*.html` pages in isolated iframes (via `?autorun` + `postMessage`,
  working over both `file://` and `http://`) with automated checks covering
  navigation, typing, state save/restore, reveal/check/clear, ninas, print
  layout and anno modes, and feature-specific assertions, plus an HTTP
  sync check verifying that `exolve.html` matches `exolve-m.{js,css}` (except
  the top comment).
- Sync 4 drifted CSS rules in `exolve.html` with `exolve-m.css` (from v1.74.6).
- Remove stale `?v...` cache-busting query parameters from `test-*.html` files.

### Minor unnumbered tweak

- Do not scale up the grid for "temp" puzzles (such as in Exet) even when
  `exolve-option: scale-up-grid:always` is set.

### Minor Version: Exolve v1.74.10: December 9, 2026

- Defer `URL.revokeObjectURL()` in `fileDownload()` with a short timeout
  instead of revoking synchronously right after `a.click()`, avoiding a race
  in some browsers that can produce 0-byte or failed downloads.

### Minor Version: Exolve v1.74.9: November 22, 2026

- Some minor tweaks after applying PRs with ipuz bug-fixes.
- exolve-to-ipuz now correctly uses "continued" for linked clues.

### Minor unnumbered doc/test update

- Updated documentation for using `hoverpic` and added it to a test.

### Minor unnumbered tweak

- A missing "const" added.

### Minor Version: Exolve v1.74.8: November 10, 2026

- Minor cleanups and bug-fixes (check for navigator.clipboard, use isDgmless
  not isDiagtamless).

### Minor Version: Exolve v1.74.7: November 9, 2026

- Store barAfterRect and barUnderRect rects in the grid cell object (needed
  for Exet).

### Minor Version: Exolve v1.74.6: November 7, 2026

- Remove some space above the preamble, making the title, byline, preamble
  look more evenly spaced.

### Minor Version: Exolve v1.74.5: October 29, 2026

- Protect `<hr>` within exolve from css overbearing padding coming from
  the surrounding style rules, set it to 0.

### Minor unnumbered tweak

- Fix random bug in exost (uploading puz files was broken)

### Minor Version: Exolve v1.74.4: October 21, 2026

- Typo/bug-fix! noNinaButton, not noNinasButton

### Minor Version: Exolve v1.74.3: October 21, 2026

- Do not make ninas automatically get shown upon "Reveal all" (thus allowing
  the solver to have fun looking for them even after clicking "Reveal all!").
- Add a new option called `show-ninas-on-reveal-all`. If this option set, or
  the `no-nina-button` option is set, then we do reveal the ninas upon
  "Reveal all!".

### Minor Version: Exolve v1.74.2: October 15, 2026

- For smaller widths, the top row of buttons spills over (bug reported on
  some iphones). Reducing the font-size makes the text hard to read.
  Have instead made the "Clear/Check/Reveal this" buttons use abbreviated
  labels (just "Clear/Check/Reveal", no " this") at smaller widths.
- On a phone, do not detect to resize events that do not change
  `window.outerHeight` to avoid jumpy behaviour when the browser's nav bar
  appears/disappears because of scrolling.

### Minor unnumbered tweak

- `Intl.DateTimeFormat().resolvedOptions().timeZone` is returning undefined for
  some users. It should not, but fixing by replacing it with:
  `Intl?.DateTimeFormat()?.resolvedOptions()?.timeZone ?? 'UTC'`

### Minor Version: Exolve v1.74.1: October 12, 2026

- Add some half-page page sizes for printing: half-{A4,Letter,Legal}.
- Add a menu to choose to print concise annos for clues that have beens
  revealed. The following progressively more concise options are
  presented:
  - Full clue + solution + anno
  - Solution + anno + def(s)
  - Solution + anno
  - Solution + concise anno
  - Concise anno
  The "concise anno" is a version of the anno in which any part wrapped
  in `{...}` is not shown.

### Version: Exolve v1.74: October 8, 2026

- Save a "settings" object in local storage. This will capture some settings
  that we want to keep sticky across reloads, across crosswords from the same
  site. This uses the key 'xlvstate:42xlvindex42' (the puzzle id '42xlvindex42'
  was already a special id that puzzles are not allowed to have as it is
  used in `exolvePuzzles[]` to save the highest index of a puzzle on the same
  page).
- For each sticky setting, we have a default value. Only when the setting
  value is different from that is it saved in local storage.
- Make the following printer settings sticky: page size, orientation, margins,
  inksaver mode. Printer settings are only persisted in local storage upon an
  attempt to print/create-PDF (just fiddling with the settings in the UI is not
  enough).
- Make all the zoom settings added in v1.73.4 sticky.
- In the saved state, also include puzzle title and setter, and display
  these (when available) in the 'Manage storage' table.
- Sticky settings are not used/saved for temp puzzles.
- For printer page size, make the deault be dependent region (inferred
  heuristically from time-zone): for North America, 'letter', elsewhere, 'A4'.
- Show the "nodir clues" heading (idefault: "Other") only when there are other
  clues (across/down/3d). This if only nodir clues are there in a crossword,
  the "Other" heading is suppressed (of course, you can still add a specific
  heading, with `exolve-nodir: Custom Heading`)).
- Minor expansion of ipuz support in exolve-from-ipuz.js
  - nodir clues
  - blocks only given in solution cells
  - notes become preamble, not explanations!

### Minor Version: Exolve v1.73.4: September 30, 2026

- Allow the user to zoom in/out in these specific elements: curr-clue,
  clue, preamble, setter, title, explanations. These controls can be
  useful when presenting on screen.
- Refactor a bit to use some CSS vars.
- Remove some annoying css outlines.

### Minor Version: Exolve v1.73.3: September 13, 2026

- Add an updateAndSaveState() call after calling customizer(), to save
  any state potentially set in the customizer.

### Minor Version: Exolve v1.73.2: August 14, 2026

- Add viewportWidth as an Exolve field to remember (for use by Exet)

### Minor Version: Exolve v1.73.1: August 12, 2026

- Simplify Home/End implementation to use the `activeCells[]` array, which
  is more intuitive for linked clues, and also for shaped-cells, orphan clues,
  etc.

### Version: Exolve v1.73: August 11, 2026

- Home and End keys jump to the start/end of the current row (Across) or
  column (Down), stopping at the grid edge, the first black cell, or a bar.

### Version: Exolve v1.72: August 9, 2026

- Scale up the grid to fill available width. The need for this became clearer
  to me (sadly) only after I switched my laptop to one with a wider screen.
- We try to use 2/5th of the available width for the grid and the remaining
  for two clue columns.
- We now always respond to window-resizing (previously we only acted if a big
  enough change happened). But we throttle the response, waiting 300ms to
  accumulate any ongoing resizing.
- The scaling up is done upto a limit (max cell width 64).
- The scaling up is not done in the following cases:
  - It's a "temp" puzzle (which stops this behaviour in Exet too).
  - The user has passed a customizer function.
  - The user has specified offsetLeft/grid-bounds.
  - There are shaped cells.
  - It's a 3d grid.
- Add exolve-options `scale-up-grid:always` and `scale-up-grid:never` to
  override the above resttrictions (with `always`) or to simply avoid
  scaling up (`never`).
- Some other minor tweaks: numberSize is now limited to a max font size,
  we assume all of the window width is available if the parentElement is
  root (or its parent is root), not worrying about a scrollbar (i.e.,
  we use window.innerWidth rather than document.documentElement.clientWidth).
  This avoids the otherwise inconsistent behaviour between the first load
  and subsequent resizing arriving at the same size.

### Minor Version: Exolve v1.71.1: July 1, 2026

- When typing an answer for a question, do not call deactivate..() so that
  the solver does not lose their position in the grid.

### Version: Exolve v1.71: June 17, 2026

- Some printing improvements: add 'Landscape' printing option, allow
  user to pick columnization.
- In landcape mode, for unfilled puzzles we use two columns, and for filled
  puzzles we use three columns (with the grid spanning 1 column).
- Exolve's picking of columnization is now the 'Auto' option for "columns",
  we also let the user pick between:
  - 2 columns (grid in 1)
  - 3 columns (grid in 1)
  - 3 columns (grid in 2)
- With this user-control now available, we've now deprecated the `exolve-option`
  settings that had a similar intent: `print-incomplete-2cols` and
  `print-completed-3cols`.
- Bug fix: we had been adjusting available printed height by -72. This was
  because printed line-height setting is often a bit bigger than the value
  used for display. Now we explicitly set `line-height` to 1.2, which fixes
  the issue.
- When splitting clues into columns for printing, allow the entire first set
  (Across, typically) to go the the second column (previously we were forcing
  at least one clue to remain, but when there's a long explanations section,
  that creates unnecessary imbalance).

### Minor Version: Exolve v1.70.6: June 6, 2026

- Move the "setter" line slightly up my getting rid of its top margin and
  adding that to the bottom margin (as it looked too close to the top of
  the grid when printing). The "title" line anyway has enough bottom margin.

### Minor Version: Exolve v1.70.5: June 1, 2026

- Keep the VERSION string only in one place in exolve-m.js (and its clone
  in exolve.html) so that we do not have to update it everywhere.
- Change the phone-display of the preamble link to say "Intro" instead
  of "Preamble"
- In Exolve Player, deal with cleaning up clues text from Guardian that
  contains duplicated clues (accessibility versions).

### Minor Version: Exolve v1.70.4: May 12, 2026

- Make the copy-placeholders button round (looks better, methinks).

### Minor Version: Exolve v1.70.3: May 5, 2026

- For linked clues, add `&amp;` and `&#038;` as child-separators. Also
  make the separator regexp case-insensitive (to catch `And` too, not
  just `and`, for eg.).

### Minor Version: Exolve v1.70.2: April 16, 2026

- Use &lt; and and &gt; instead of &#9668; and &#9658; for prev/next clue. The
  buttons look neater this way.
- When in notes, Enter takes us back to the grid (from v1.70). But there was no
  way to add an newline within notes, because of that. Stop jumping back to the
  grid if Ctrl or Shift has been pressed apart from Enter.

### Minor Version: Exolve v1.70.1: March 31, 2026

- Fixed regression: Enter key in grid should *not* take us to the notes
  panel! Many thanks to raphdesbiens-cmd@ for reporting the bug promptly
  and suggesting the fix.

### Exolve v1.70: March 31, 2026

- Tweaks to the phone keyboard: add an optional fourth row of keys on top.
  The fourth row can be made visible by tapping the "More" button. It's sticky,
  but can be dismissed by tapping on the "Less" button that replaces "More".
- The extra row has arrows, enter, space, "Notes", "\*", underscore and pipe.
- Also add a "Help" button to the phone keyboard, to explain things. The
  explainer text appears above the keyboard and can be dismissed by clicking
  in it (or by clicking Help again).
- Make the Enter key toggle back from the Notes panel to the grid (apart from
  Ctrl-/, which still works too). From phones, this is convenient and now a
  bit more needed as the Notes button is available on the phone keyboard and
  you need a convenient way to get back (Ctrl-/ is not possible from most
  phone keyboards).
- With the space bar (and the diagramless bar keys, underscore and pipe) now
  available on the phone keyboard, allow phone keyboards too when there are
  diagramless cells (previously disallowed).
- Moreover, for diagramless puzzles, enable the fourth row in the phone keyboard
  by default.
- Fix space bar to mean "clear cell and advance" again, except in diagramless
  cells, where it (continues to) toggle block placement.
- Bug-fix: Empty preamble elements should have display = none. Without this,
  on phones, we also had a slight grid-centering problem.

### Minor Version: Exolve v1.69.5: March 29, 2026

- Phone keyboard: tie letter entry to the "pointerdown" event itself rather
  than the click event. The click event does not fire if the finger slides off
  or if there is a long press.
- But close the keyboard (after the close button is clicked) only after
  the click event, as otherwise the click event might get passed on to
  some underlying element.

### Minor Version: Exolve v1.69.4: March 3, 2026

- Made `DGMLESS_BLOCK_SCALE` a property of the Exolve object (defaulting to
  0.5). This can now be tweaked (via something like
  `exolve-option-DGMLESS_BLOCK_SCALE:0.8`) to make the diagramlesss larger
  or smaller (1.0 will fill up the cell).

### Minor Version: Exolve v1.69.3: February 28, 2026

- Bug-fix: `clue.showBlanks` was getting used outside the loop (for setting
  `Exolve.hasPlaceholders`);

### Minor Version: Exolve v1.69.2: February 28, 2026

- Make extra headings in clues lists appear in the Notes panel too.
- Also, if the nodir section has a heading (`noDirHeading`), then show that
  too in the Notes panel.
- Simplify the code for handling `newTableHeading` a bit (there was no
  need for a separate boolean `startsNewTable`).

### Minor Version: Exolve v1.69.1: February 27, 2026

- Add `exolve-option: top-clue-wysiwyg` to render the top clue in a
  tabular DIV instead of an inline SPAN. When this option is used, any BR tags
  in the clue are retained when it is shown above the grid (without it, they
  get turned to slashes).
- Give the clue label the `xlv-clue-label` class even when shown above the grid.
  Otherwise it does not get some styling there in the `top-clue-wysiwyg` mode
  (making it wrap oddly, for example).
- Bug-fix: show suggested placeholder text in the curr-clue too.
- Bug-fix: actually use the *last* enum in a clue, even if it's a "(?)".
- Bug-fix: clue labels that were clickable (for setting "solved" state
  manually when not all cells are known) used a css rule that incorrectly
  used `td:first-child` (broken if extraction slots are used, as in
  test-mixed-solved.html). Change tp `td:xlv-clue-label`.
- Bug-fix: checking if a clue had all cells filled (for setting the colour
  of its label) was flawed for linked clues with overlapping lights. Fixed
  by getting all cells and checking (instead of relying on enumLen).

### Exolve v1.69: February 25, 2026

- Allow diagramless cells to have user-toggleable bars with
  `exolve-option: diagramless-bars`. Toggling can be done with
  `|` and `_` keys (for bar-after and bar-under, respectively).
  - Add the state of diagramless bars to the state-saving/parsing,
    (using '1'/'0', but only when there *is* a toggleable bar).
- In the `exolve-grid` specs, if you place a `|` or `_` or `+` *before*
  the diagramless marker `*`, then the bar(s) are not shown (the user
  has to figure them out). If you place the bar marker *after* the `*`,
  then a bar is shown (and the user does not get to toggle it). If you
  provide solutions in the grid specs, then check/reveal buttons will
  also check the correctness of any user-placed bars.
- Change how user-toggleable blocks work in diagramless cells:
  - Don't use a display char that looks like a square (for one thing,
    it's colour is hard to tweak). Instead, use an SVG rect.
  - Give the diagramless block as well as bars a colour that is
    tweakable with `colour-dgmless-divider`. Note that this
    colour does not become purple and fade when we overwrite a letter
    with a block (it wasn't happening earlier too, as that block
    character that we used was difficult to colour, as noted above).
- "Check" cell/curr/all, on diagramless cells with bars/blocks now
  only clears misplaced blocks/bars (does not supply what the user
  hasn't found).
- Add an explicit `restoreState()` call in `maybeResizeGrid()`, to
  recover diagramless bars/blocks state.
- Add `exolve-option: diagramless-asymmetric` to stop forcing
  symmetric actions when toggling blocks (and now bars, possibly) in
  diagramless cells.
- Add `exolve-option: extra-space-on-top:<N>` to increase (or decrease,
  with a negative value) the vertical space between the title/preamble
  section and the top of the grid/clues, from its default value of 56 pixels.
- Allow `cell-decorator`s to be added to dark cells too. This can be used
  to decorate any large areas of dark cells in puzzles that have them
  (typically in irregularly shaped puzzles).
- Tweaks to gnav (nav by clicking on grid) and cnav (nav by clicking on clue):
  - `starts{Across,Down}Cells() now bails out on diagramless cells.
  - If there are diagramless cells, but some non-diagramless cells form
    full across/down lights, and an across/down clue identifies its
    start cell as the start cell of such a light, and the lengths match,
    then we decide that we've found all the cells of that clue.
  - If there are diagramless cells, `markClueStartsUsingGrid()` marks
    A/D clue starts when it can, but it does not assign any numbers.
    Such clue-start-marking comes in useful in the way described by the previous
    bullet.
  - If we click on an A/D clue whose start is known, but not the length,
    and if that start has an orphan span abutting it, then we highlight the
    whole span.
  - Rename "diagramlessSpan{A,D}" to "orphanSpan{A,D}" and include non-dgmless
    orphan cells too in these. An example would be an unclued across clue (or
    one that is clued via a nodir, but in a jigsaw puzzle).
  - If a nodir clue span of cells fully subsumes an orphan span (after the
    latter has been extended on either side if appropriate, by any
    reachable lights), then we remove that orphan span from its cells'
    navigation (thus, clicking on a cell will trigger the nodir clue getting
    activated).
  - Bug-fix: When assembling orphan spans along A/D, do not include
    cells that already have been found in that A/D direction in another
    clue (except when extending on the sides).

### Minor Version: Exolve v1.68.2: February 15, 2026

- Minor styling tweaks for the new nav buttons. Make default background
  `transparent` (instead of `whitesmoke`) and make `font-weight` always be
  `bold` (instead of only upon hover, which was creating a janky resizing in
  Firefox).

### Minor Version: Exolve v1.68.1: February 15, 2026

- Minor bug-fix from v1.68: when the x button is clicked on the phone
  keyboard, we do need to handle the 'click' event (otherwise it propagates
  on to the clue underneath).

### Exolve v1.68: February 14, 2026

- Make the buttons under the grid centered. Add prev/next nav buttons on the
  outsides of the top button row. Remove similar buttons that were there at
  the top, in the current clue.
- Make these buttons look nearly grid cells, stylistically (unlike the other
  buttons).
- Change the icons used in these next/prev buttons to left/right-pointing
  triangles.
- Add `relabel` options for most of the styling of these buttons.
- The motivation for this is that the old buttons were nearly useless because
  they were too small and too close to each other (especially a problem on
  phone displays).
- Phone keyboard tweaks: add hover-bubble to show and confirm the letter that
  was pressed, add a little more margin at the top.
- In the top (current clue) colour the clue number with darkred (customizable
  via `colour-curr-unsolved`) when not fully filled.
- When deactivating, remember the last `currClueIndex`, and use it for resuming
  next/prev navigation.

### Minor Version: Exolve v1.67.4: February 10, 2026

- Also add a userAgent check for confirming that we're on a phone (to
  avoid a false positive on touch-screen laptops where we somehow start
  with a small window).
- Tweak alignment of checkboxes

### Minor Version: Exolve v1.67.3: February 5, 2026

- Make `viewportDim/getViewport{Width,Height}()` go back to referring to the
  actual viewport (as we need that to decide if we're on a phone). The
  additional constraint of reducing to fit the container div (as is sometimes
  needed) is now handled by setting a separate `viewportDimUsable` field.
- Also adjust viewportDimUsable for horizontal margins.
- Make ExolveKB a singleton object shared by multiple puzzles on the page if
  needed. Add a die() method to reset it (for use in exolve-player). But if
  revived after die(), it does not need to look at all the non-Exolve input
  elements for adding keyboard-hiding handlers.
- ExolveKB: do `focus` listening on *all* crosswords on the page.
- ExolveKB: give the keyboard `z-index: 3`.

### Minor Version: Exolve v1.67.2: February 4, 2026

- Made all `box-sizing` styles to be `border-box`, and made `getViewportWidth()`
  return the width of the parent div if it was not fully wide (as is often the
  case in blogs), finally fixing some width-overflow issues. Only a clue label
  element still needs to have `content-box` (used for aligning clue numbers and
  indenting clues properly).
- Separated "phone display tweaks" and "phone Exolve keyboard" into two
  independent things. Both are possibly used when we detect a phone display.
  Phone display tweaks are made if the top is very near the viewport top.
  Exolve keyboard is shown is the language is English (plus a few constraints
  as noted in the README).
- Bug-fix: restore keyboard after printing, if needed.
- Fixed the "automatic keyboard appearing along with Exolve keyboard issue":
  we now attach a `focus` listener to all inputs/textareas/contenteditables
  and hide the Exolve keyboard.

### Minor Version: Exolve v1.67.1: February 4, 2026

- Make the phone keyboard key rectangles slightly taller.

### Exolve v1.67: February 4, 2026

- Optimizations for mobile phone displays.
- Detect that we're on a phone (dim <= 500 AND touch events).
- When on a phone, put setter and title on the same line, and reduce the
  title's font size a bit. Do this by adding an `xlv-phone-display` class
  to `this.frame` and adding CSS rules.
- Move the preamble element to go above the clues instead of taking up space
  at the top. Add a link at the top to scroll to it if there is a preamble
  (all only when detected to be on a phone).
- For printing: undo-before and redo-after (all these tweaks).
- Add `interactive-widget=resizes-content` to all meta/viewport tags in html
  files: this fixes (on Android) the fact that the top clue was not staying
  sticky when an on-screen keyboard was shown.
- Add `maximum0scale=1` too to meta/viewport tags: this stops automatic
  zooming on iOS, when a cell is clicked.
- For English, add an on-screen keyboard (on phones). On Android as well as
  iOS, the automatic keyboard is too big. On iOS, it also prevents the problem
  of the top clue not being sticky with the automatic keyboard.
- When Exolve's on-screen keyboard is shown, disable the automatic keyboard
  by intercepting the focus event on `gridInput` and calling `preventDefault()`
  as well as `blur()`. Also add CSS rules to avoid doungle-tap-zooming on the
  keyboard.

### Minor Version: Exolve v1.66.2: January 29, 2026

- Add a way to specify a concise version of a very long clue. This
  is done similar to the way hints can be specified: via a line immediately
  following the clue that looks like `Concise: ...`.
- The concise version is shown in clues lists. The full version is shown
  when the clue is the current clue. Printing always uses full versions.

### Minor Version: Exolve v1.66.1: January 22, 2026

- Move the hints light-bulb to appear at the top-right (float) of the
  enclosing container. This generally looks better, and is more usable
  when the clue is so long that it requires a scrollbar.
- When a new hint is shown, scroll it into view. Similarly, when the hints
  are hidden, scroll to the bulb. BUT: do all of this only within the current
  clue *and* when it has a visible scrollbar.
- Register a new Exolve crossword into the global exolvePuzzles object
  only at the very end (so that in case an exception is thrown at some
  point then we do not create the entry).

### Exolve v1.66: January 5, 2026

- Add print/pdf font-size choice `auto` and make it the default. We iterate to
  pick the largest font size that will let the crossword fit within one page,
  when the `auto` setting is used. I've been manually doing that forever, and
  it seems like a good default (even if it adds a little bit of delay).
- Remove paginate() to reduce complexity. It was used to try to break clue
  columns in a lined-up manner when spilling to multiple pages. But
  mult-page printouts/PDFs still are pretty weird-looking, this complexity
  is not worth it (and there's a better option now of getting single-page
  output, with font-size `auto`).
- Move the 'Print wysiwg' button to a separate row (it does not use any
  settings from the settings panel anyway).
- Allow length-1 nodir clues.

### Exolve v1.65: December 18, 2025

- Theere is no change to core Exolve. However, this revision adds the
  `exolve-exost.js` file that is the client library for uploading and
  managing crosswords at the [Exost](https://xlufz.ratnakar.org/exost.html)
  Crossword Hosting site (that I've just set up).
- Exolve Player now uses this library, and you can upload crossword to
  Exost directly from it.

### Minor Version: Exolve v1.64.5: December 16, 2025

- Disable webifi for temp puzzles.

### Minor Version: Exolve v1.64.4: December 16, 2025

- Add new 'exolve-host' field for showing hosting info within the crossword
  metadata section.

### Minor Version: Exolve v1.64.3: December 14, 2025

- When creating an exolve id, only use alphanumeric characters (basically
  get rid of the `#` that we were inserting). Also, when creating the id
  by hashing the puzzle, remove def markers from clues (the aim is that
  if the same crossword is used with and without solutions, we create the
  same id).
- Make deDefMarkers() also strip away in-clue-anno class names.

### Minor Version: Exolve v1.64.2: December 5, 2025

- When parsing a list of linked clues, if a child's dir is not
  specified, then we were picking the current direction. Do not do that
  if the current dir already has a clue with the child's number and that
  clue as an enum specified.

### Minor Version: Exolve v1.64.1: December 1, 2025

- Bug-fix: grid input wrapper size should be set in displayGrid().
- Bug-fix: after a resize event, restore focus to wherever it was before
  (which could even be outside of Exolve), if that element is still in
  the DOM.

### Exolve v1.64: November 25, 2025

- Refactor the code so that we can resize the grid repeatedly.
- Make handleResize() also resize the grid, if the available
  min viewport dimension changes by more than 25 pixels.
- Make sure that we clear out any HTML elements attached to
  grid cells, including setting innerHTML to '', so that we do not
  have memory leaks.
- When redisplaying the grid, restore current active cells/clue, if any.

### Minor Version: Exolve v1.63.13: November 13, 2025

- Make a few grid/clue-related functions take optional grid/clues
  params, so that we can use them from Exet on ExetFillState.

### Minor Version: Exolve v1.63.12: October 28, 2025

- Add a class and id to the above-clue span that holds the prev/next buttons.

### Minor Version: Exolve v1.63.11: October 3, 2025

- Fix a corner case in exolveFromText(): sometimes newlines get
  spliced within the enum part, when copy-pasting from a PDF.
  Remove such newlines first.
- Simplify the regexps for identifying clue lines and clue starts:
  the part that was trying to parse linked clue numbers was a bit
  flawed, and was anyway optional, so removing it is fine.

### Minor Version: Exolve v1.63.10: September 20, 2025

- Allow the Cmd key to be used on Macs instead of the Ctrl key.

### Minor Version: Exolve v1.63.9: September 16, 2025

- Add optional `deleteState` param (defaultingto false) to `destroy()`
  for deleting saved state (to be used from Exet for temp crosswords
  created for printing--those temp crosswords do not have notTemp
  set as they need before/after-print handlers).

### Minor Version: Exolve v1.63.8: September 15, 2025

- Refactor `printGridSvg()` to use a function that takes the filename
  as an arg (we'll use it from Exet too).

### Minor Version: Exolve v1.63.7: September 15, 2025

- Refactor file-downloading code to Exolve.fileDownload(), so that we
  can also reuse it from Exet.

### Minor Version: Exolve v1.63.6: September 12, 2025

- Instead of using the image background that was supposed to make it
  look like a notebook, style `xlv-input` with an underline. This is
  a single-line text-entry field used in the print-settings panel, and
  the repeated background was anyway not showing up.
- Remove the annoting 4 pixel gap at the bottom of the SVG element.
  This was coming from the SVG having a default `inline-block`
  rendering, which is now changed to `block`.
- Add an option to save the current grid as an SVG file. CSS styling
  of fonts and cell colours are somewhat hackily added to this
  obscure feature.

### Minor Version: Exolve v1.63.5: July 18, 2025

- When printing, also scale title/copyright/anno font sizes.

### Minor Version: Exolve v1.63.4: July 16, 2025

- Only a tweak to exolve-player.html: sometimes exolveFromText() takes
  a long time in set-up (when there are lots of baseline candidates, as
  can now be the case after v1.63.3). Force the UI to refresh and show
  the red "Working! ..." button immediately in xlvpShowText().

### Minor Version: Exolve v1.63.3: July 15, 2025

- This update only touches exolve-from-text.js. It makes a few improvement,
  now handling a few more cases for linked clues.
- If there's a linked enum that has chunks shorter than length 3 at the
  beginning or end, then combine those chunks with their neighbours.
  This reduces complexity (by cutting down the number of possiilities).
- Add special cases for total length = 9 and enum only indicating one
  chunk (we had such special cases already for total length = 6, 7, 8).
  The special cases try these splits: [3, 6], [4, 5], [5, 4], [6, 3].
- When the number of lights is exactly two, and the enum-determined
  chunks number 4 or more, previously we were giving up. Now, we
  handle this too, by simply trying to split at each of the natural
  boundaries (this was listed as a TODO in the code, is now handled).
- Add a couple more autogrid test files.

### Minor Version: Exolve v1.63.2: May 17, 2025

- Instead of hasEnums, which was set to true if *any* clue had a numeric enum,
  compute and set allCluesHaveEnums, which is a more useful property for Exet,
  because that's the situation when we want Exet to require enums.
- In exolve-to-puz.js and exolve-to-ipuz.js, get rid of "showEnums": if a clue
  had an enum, it should be shown, if not (or if it was hidden with a \*),
  then it should not.
- In exolve-to-ipuz.js if ipuz does not have solutions, then use '0" for
  light cells (not '?'), thereby preventing "Reveal all" from showing up.
- Save enumParse in clues.
- When parsing enums, let afterClue point to the start of the part of the
  clue where the enum begins (if it exists, else end of clue)

### Minor Version: Exolve v1.63.1: May 14, 2025

- Add better support for enum-less clues in US-style crosswords: the marker
  `[]` can now be used to separate an enum-less clue from in-clue
  solution/anno.
- Make `parseEnum()` detect this marker and report it in the returned parse
  object has `\.hasEmptyBracs`.
- Bug-fix: exolve-from-ipuz.js was outputting 0 as cell solution in exolve,
  which made it break when a puzzle had only some solutions available. Changed
  to '?'.

### Exolve v1.63: May 13, 2025

- Add exolve-to-ipuz.js for converting Exolve format to ipuz.
  We only support "simple" puzzles at this time (no diagramless cells,
  no nodir clues, not 3d, etc.).
- Set Exolve.hasEnums if any clue enum provides a numeric length.
- In exolve-player, when using exolve-to-{ipuz,puz}.js conversions, use
  hasEnums to decide what kind of crossword it is (with enums or without),
  rather than asking the user to decide whether to suppress enums.
- Bug-fix: exolve-to-puz.js for saving current letter entries in cells
  as solutions (now it uses the actual cell solutions).
- Minor clean-ups.
- Bug-fix: in exolve-from-ipz.js, suppress display of enums added
  only to append anno/solution to a clue.
- Add '(abbr.)' and '(acr.)' and some variants to known enums. These
  are often used in US-style crosswords.
- Add support for hints in questions (similar to clues). Refactor
  the hints-in-clues code and reuse it, as an `ExolveHints` class.
- Save the ExolveHints object for each clue in the clues[ci] object.
  When returning to a clue, use its previous number of hints-shown
  as the starting point.
- Make the 'Hint:' prefix in clues/questions bold.

### Minor Version: Exolve v1.62.1: April 27, 2025

- Add a way to prevent some cells from allowing multi-letter
  entries when rebus-cells option is used. In some puzzles, you
  want to use rebus cells, but not everywhere. You can now do this
  with `exolve-no-rebus` sections, in which you can specify any
  combinations of cells and lights to exclude.

### Exolve v1.62: April 25, 2025

- Allow saving as .puz from exolve-player. The code for this was
  refactored out of exet and brought into a new file called exolve-to-puz.js.
- Also move a couple of clue formatting functions from Exet to Exolve
  (these are needed in exolveToPuz().

### Minor Version: Exolve v1.61.5: March 15, 2025

- Make the gnav-span ordering adhere to the clue ordering when a
  cell is a part of a light in the current direction. The bug was
  that if we had nodir clues with shaped cells, or if we had a 3d
  puzzle with some reversals, then the fancy ordering would appear
  jumpy.

### Minor Version: Exolve v1.61.4: March 10, 2025

- If a clue has cells revealed in square brackets, then also reveal
  the contents of those cells when "Reveal this" is clicked for that
  clue (even if the clue-to-cell mapping is otherwise not shown).

### Minor Version: Exolve v1.61.3: March 10, 2025

- Continued bug-fix: when a clue has placeholder blanks that were added
  with underscores, allow the blanks to be cleared with a second click
  on clear-all.

### Minor Version: Exolve v1.61.2: March 10, 2025

- Continued bug-fix: when a cell to be activated is not the part of
  any clue, also deactivate the last clue shown.

### Minor Version: Exolve v1.61.1: March 10, 2025

- Bug fixes for nodir corner cases: If a nodir clue specifies some
  cell multiple times, the code wasn't handling it well.
- grid[][].nodirClues[] array is now de-duped.
- When toggling direction upon landing on a cell, if that cell has
  no clues, then set dir to 'A' rather than the last nodir clue active.
- If there is only one cell in a clue, don't treat it as a snake.

### Version: Exolve v1.61: February 22, 2025

- Allow parameters in cell-decorators, so that we can vary a decorator
  depending upon which cell it is in. The mechanism is to allow `$1`,
  `$2`, etc. to be present anywhere in the SVG specs for a decorator. In
  the `exolve-grid` section, when a decorator is placed in a cell, values
  are supplied for the parameters, using colon-prefixed suffixes. E.g.:
```
  exolve-cell-decorator: <text x="2" y="15" style="color:$1">$2</text>
  exolve-grid:
    0{1:green:*} . ...
```
- Spaces get stripped from parameter values. Parameter values cannot
  contain any of `:` or ','.
- If the dollar symbol itself is needed in the SVG specs, it needs to be
  indicated using `$0`.
- Bug fix: `addCellText()` was using the next cell to compute some
  coordinates, but this doesn't work with non-standard grid-spacing. Fixed.
  Also updated the documentation to say that parameterized
  `exolve-cell-decorator` is the preferred way to add text decorations to cells.
- exolve-from-text.js: Found published grids in the wild that contain
  the 2x2-all-white-cells pattern that I was rejecting outright. Modify
  the algo to first try with such 2x2s ruled out, but if that fails, then
  try everything again, allowing the 2x2. Also relax maxToBlacken to 6
  from 5. Finally, add a sorter to sort the results if there are multiple
  results, using some heuristics (loweset num-unchecked-pairs +
  max-horiz-black-span + max-vert-black-span + num2x2Whiteo).
- In exolve-player.html, delete old Exolve puzzles for multiple-matching
  choices inferred from text.
- Add a test for autogrid that contains a 2x2-all-white block.

### Version: Exolve v1.60: February 18, 2025

- Add support for non-standard cell shapes via `exolve-shaped-cell`, which
  specifies the cell shape using SVG and also indicates where the cell label
  (if any) should be placed. In the grid, a cell can be marked to have
  shape #k (k = 1, 2, ...) by suffixing it with `[k]`. It can also be moved
  to a desired `(x,y)` instead of its implied position, by using the suffix
  `[k,x,y]`. Shaped cells are assumed to be disconnected from all their
  neighbours and can only be included in `nodir` lights.
- Shaped cells typically need to be marked with bars/lines/curves to "block
  them off" in certain directions. We add the notion of `exolve-cell-decorator`
  that can be used to add arbitrary SVG decoration to any cell. The decorator
  is specified by listing one or more SVG element specs, optionally prefixed
  by the word "non-clickable" if the separator does not naturally belong to
  the cell it is in (and hence clicking it should not activate that cell).
- In the grid, a cell can be marked to contain separators numbered k1, k2, ..
  (1-based) by suffixing it with `{k1,k2,...}`.
- To help with arrow-key-navigation in grids with shaped cells, we add this
  small tweak: if there is no light cell in the direction of the arrow, but
  there is a light cell immediately diagonally (on either side), then we
  navigate to that cell.
- Add `exolve-grid-spacing` and `exolve-grid-bounds` to help with creating
  grids with shaped cells. Overriding spacings is useful for shapes such
  as diamonds and hexagons. Overriding bounds is useful when cells are
  placed arbitrarily (not along a grid).
- Update README.md with details on all the above.

### Minor Version: Exolve v1.59.4: January 29, 2025

- If in-clue solutions are provided, but not in-grid, then try to copy
  the in-clue solutions to the grid.
- Use the above in `exolve-from-text.js` to enable auto-inferring grids
  *with* solutions if any clue text past the enum contain the solution
  in square brackets.
- Add a simple mechanism to augment clue texts (parsed by `exolve-from-text.js`
  with sections containing solutions (instead of Exolve's square-brackets
  convention, which may get tedious to create):
```
  Across solution[s][:]
  1 ...
  ...
  Down solution[s][:]
  1 ...
  ...
```
- The above format is case-insensitive. The word "solution" must appear
  either as a standalone-heading, or as part of the "Across/Down solution"
  heading.
- Similarly, annotations can be provided using similar sections (just replace
  "solution" above with "annotation". Theses solutions/annotations sections
  can only appear after the clues.

### Minor Version: Exolve v1.59.3: January 8, 2025

- Add some more fields to the list of expected ones, as we want
  to make sure that these fields are always present in Exolve
  puzzle structures.

### Minor Version: Exolve v1.59.2: December 30, 2024

- When parsing, if "#" is preceded by a non-space char, then do not
  treat it as a comment marker. Update test-15x15-unsolved.html to
  have examples of when # is and isn't treated as a comment marker.

### Minor Version: Exolve v1.59.1: December 26, 2024

- Re-add the getCellsEntry() function that was deleted by the last
  version (it is used by Webifi).
- Add getCellsEntry() to the list of expected functions in the test.

### Version: Exolve v1.59: December 22, 2024

- Add support for alternative solutions:
- `exolve-alternatives: <cell>:<letter>` says that `<letter>` is an
  alternative solution for the cell identified by `<cell>`.
- We disallow specifying the same cell in more than one `exolve-alternatives`
  section. The reason is to avoid the possibility of puzzles where the solver
  may reach a dead-end conflict in choices from two groups. Dealing with such
  conflicts would have required adding code complexity as well as user interface
  complexity.
- The above way of specifying alternatives means that you cannot specify more
  than one alternative for a cell.
- Revealed in-clue solutions will include all possible solutions for a clue.
  The solutions where some `exolve-alternatives` groups are used will be
  shown with a superscript that is a comma-separated list of all group numbers
  used in crafting that alternative.
- We disallow using `exolve-alternatives` when there ar diagramless cells or
  when any cell does not have a solution. We disallow more than 3 distinct groups
  of alternatives within any single clue.
- Bug-fix: rebus cells were not working with digits or special chars.
- Fix documentation for Spacebar semantics in diagramless cells. It does *not*
  toggle the addition of a block, it only adds (deletion can be done with
  backspace/delete key).

### Minor Version: Exolve v1.58.8: December 16, 2024

- Fix the Enter keyboard shortcut to switch directions.

### Minor Version: Exolve v1.58.7: December 11, 2024

- 'Check this' and 'Check all!' used to behave like 'Reveal this' and
  'Reveal all!' respectively if they found no mistakes: they would reveal
  any clue annos available. This was not intuitive and could be an unnecessary
  spoiler. Removed this behaviour (solvers can always click explicity on
  'Reveal this' and 'Reveal all!' if they want to).
- When showing a warning (mismatched enum or missing clue, currently), save
  the options that can be used to get rid of these warnings, in a Exolve
  member array (optionsForWarningFixes).
- In exolve-player, do not just always use options to ignore warnings. Show
  the warnings by default. For the "dismiss" X button, override the hover-text
  to say this:
    - Click to dismiss warnings persistently (appropriate options
      will be added to Exolve specs for this crossword)
  And if the user does click to dismiss, then save the needed options in
  the Exolve specs so that the warning do not reappear the next time the user
  reloads. If the user copies specs from the player, these options to ignore
  will or won't be there in the specs depending on whether the user has not
  dismissed or dismissed the warning.

### Minor Version: Exolve v1.58.6: September 9, 2024

- Deal with a clue-parsing corner case: Eg.:
```
Across
...
26, 26 Some clue (5,5)
```
  Here, the second 26 now correctly gets interpreted as 26D.

### Minor Version: Exolve v1.58.5: August 1, 2024

- Tweak to the colour-only-cell-bottom option: remove the small 2 pixel
  gap around the bar, and increase its opacity slighlty.
- Update version numbers in test files.

### Minor Version: Exolve v1.58.4: July 29, 2024

- Add `exolve-option: colour-only-cell-bottom`. This is applicable to
  cells coloured with both `exolve-colour` and `exolve-nina`. It makes
  exolve colour only a bar at the bottom of the cell, instead of colouring
  the whole cell. This option can be useful for creating print-outs, as
  overlaid colours tend to blur the printed text in the cell. This option
  is ignored in 3d, for now (a bit too much more trig needs to be thought
  through :-)).

### Minor Version: Exolve v1.58.3: July 20, 2024

- Add a "force-grid-scale" print setting.

### Minor Version: Exolve v1.58.2: July 19, 2024

- Rename "urls-as-qrcodes\*" and "urls-to-qrcodes\*" to "url-qrcodes\*"
- Make the url-qrcodes heading "Links" customizable.
- Add more left-padding for url-qrcode images.

### Minor Version: Exolve v1.58.1: July 15, 2024

- Add a printing option to convert URLs in the Explanations section
  to QR codes. The option is only shown if there are any links in
  the Explanations section.

### Version: Exolve v1.58: July 10, 2024

- Several changes to printing and printing options. Add a prominent
  menu in the print settings that lets you print:
  - Grid and clues
  - Only grid
  - Only clues
  My motivation is to create PDFs that I can stitch together to create
  a book of crosswords, but hopefully others will find other uses as well.
- A couple of printing options go away. I do not think anyone used them:
  printing a page-break agter the grid (never really wored on most
  platforms), and printing the preamble below the grid.
- The "Inksaver" printing option moves up to go to the top line in the
  printing panel.
- Instead of specifying just a single common margin, you can now specify
  four numbers (all in inches), for the top/right/bottom/left margins,
  respectively. You can also specify just 1 or 2 or 3 numbers (missing
  values will be copied from their symmetric counterparts, and if that's
  missing too, then from the last available value).
- Add options to selectively exclude any of these elements from printing:
  title, setter, preamble, explanations, copyright, questions.
- Add textarea inputs to allow specifying a header and/or a footer. These
  can be arbitrary HTML snippets. They get stuffed inside DIVs at the beginning
  and end, respectively.
- Make QR-code location choices be "bottom-right of the page" and
  "bottom-left of the page." (killing the "to the right of the preamble"
  option).
- Bug-fix: if a clue panel is completely emptied out during printing
  (because of balancing heights), then hide it, so that it does not add
  a vertical margin.
- In "only-grid" mode, print the copyright string under the grid, to
  the right.

### Minor Version: Exolve v1.57.5: June 21, 2024

- Replace the deprecated googlecharts QR-code web service with quickchart.io.

### Minor Version: Exolve v1.57.4: June 4, 2024

- Add links to the new discussion group
  ["Exolve-Exet-Etc"](https://groups.google.com/g/exolve-exet-etc)
  to the documentation as well as the Exolve info panel.
- Change these link anchors to be hyphenated: "Report-bug" and
  "Exolve-on-GitHub" to improve readability. Add hover-text for
  "Report-bug".

### Minor Version: Exolve v1.57.3: May 4, 2024

- Same as 1.57.2, but for xlv-button: use css width 'inherit', to
  override weird default button styling in some blogs.

### Minor Version: Exolve v1.57.2: May 4, 2024

- Make xlv-small-button use css width 'inherit', to override
  weird default button styling in some blogs.

### Minor Version: Exolve v1.57.1: May 2, 2024

- On Firefox, innerText can create spurious newlines as `\n<br>` in
  the HTML becomes `\n\n`. This created weird looking text from
  'Email notes'. Fixed by replacing consecutinve newlines with a single
  one, in the 'Email notes' code.

### Version: Exolve v1.57: May 1, 2024

- Allow one or more hints to be added to any clue. The hints can be
  progressively revealed when a clue is the current clue above the grid,
  by clicking on a lightbulb that shows up if there are any unrevealed
  hints left.
- Clicking on the hints dismisses them.
- The styling can be customized through exolve-relabel and exolve-colour.

### Minor Version: Exolve v1.56.7: April 9, 2024

- Call getElementsByClassName() only on the current puzzle element, instead
  of calling on document, as that's buggy when multiple puzzles might be
  present (for example, in Exet when showing a preview for selecting a
  previous revision).

### Minor Version: Exolve v1.56.6: March 18, 2024

- Allow placeholder text to contain multi-character letters separated
  by spaces (for languages such as Hindi).

### Minor Version: Exolve v1.56.5: February 5, 2024

- If Shift-click is used on a grid cell, do not toggle direction. This is
  useful to come back to the grid from some other input element (such as
  Jotter or Notes).

### Minor Version: Exolve v1.56.4: January 24, 2024

- When parsing enums like "(one word)", we were allowing arbirary words
  ending in "w" inside the parens. Fix that (to some extent).

### Minor Version: Exolve v1.56.3: December 5, 2023

- Add the notion of an `xlv-only-print` class (mirroring the existing
  `xlv-dont-print` class for any elements that make sense only in the
  printed version.

### Minor Version: Exolve v1.56.2: November 25, 2023

- Make "Your Puzzle Title" be the example title in exolve-m-simple.html

### Minor Version: Exolve v1.56.1: November 20, 2023

- Make `revealAll()` also return false if the user did not confirm.
- Like `revealAllHandler()`, create a `clearAllHander()` that calls
  `clearAll()`, allowing users to override `clearAll` inspite of the bound
  handler.

### Version: Exolve v1.56: November 19, 2023

- Add support for "rebus cells"—cells in which the solution may contain multiple
  letters with `exolve-option: rebus-cells`.
  - With this option set, pressing Shift while entering a letter lets you place
    multiple letters into a cell.
  - Double-clicking on a cell also activates multi-letter entry (useful for
    phones).
  - If a cell already has multiple letters, then entering more letters into it
    is directly possible (without having to press Shift or to double click).
- Reduce font-size automatically to fit multiple letters in rebus cells..
- For scripts with multi-char letters (such as Devanagari), enable the entry of
- Move the right-arrow triangle (and the left-arrow triangle in reversed
  lights) in the current cell to go under the letters rather than to the right,
  when rebus-cells are present. This creates more available space for letters.
  multiple characters via the same Shift/double-click mechanism as used in
  rebus cells (previously it was always activated, which meant there was never
  any auto-advancing, which was a bit annoying).
- Disallow rebus cells if the script has multi-char letters, or if the crossword
  has diagramless cells (to keep the code simpler).

- Add support for "letter maths" in the Jotter scratchpad. This is a feature
  that lets the solver test whether a bunch of fodder words can be anagrammed
  to get the solution they are thinking of, and to see what if any letters
  might be missing. If you type "Astronomer - moon starer =" into the
  scratchpad, then it will cleared away as soon as you type the equals sign.
  If you type "Asterix Obelix Dogmatix - Vitalstatistix =" then it will be
  replaced by "er Obex Dogmx - Vtst".

- When placeholder blanks are placed after a clue (indicated through one or
  more underscores just beyond the enum), make the number of blanks be the
  max of the count of underscores and the placeholder dots-pattern implied by
  the enum (e.g., "... (3,4)" implies "··· ····").
- Get rid of any extraneous width in placeholder blanks by applying a
  max-width style.
- Allow the placeholder text to be overridden. So, instead of the dots-pattern
  implied by the enum, you can have any arbitrary text. This overriding text
  should be specified in square brackets just beyond the underscore(s). E.g.:
  ```
    What the sign said (3,2) _ [Munch!?]
  ```
- Minor bug-fix: call `updateActiveCluesStatea()` in the Delete-key handler.

### Minor Version: Exolve v1.55.1: November 14, 2023

- Added support for delete key to erase contents of highlighted cell.

### Version: Exolve v1.55: November 1, 2023

- Add `exolve-option: add-extraction-slots` to add a column of
  inputs in front of the clues.
- Minor clean-ups and refactorings.

### Minor Version: Exolve v1.54.6: October 31, 2023

- Add some more error reporting to exolve-embedder.js.

### Minor Version: Exolve v1.54.5: October 3, 2023

- Parse enums like (5 6) too.
- In exolve-from-text, allow there to be a period or
  colon after the clue number.

### Minor Version: Exolve v1.54.4: October 2, 2023

- Add an Inksaver option to printing.

### Minor Version: Exolve v1.54.3: October 1, 2023

- Allow the QR code to be printed at the bottom-right of the whole
  puzzle (and make that the default option).
- Styling tweaks: don't set styles for "table", make a class called
  "xlv-clues-table" and use that.
- Change the way darl-mode-only/light-mode-only colour options are
  specified: colour-light-<name> conflicts with a few already existing
  light-<name> options. Use "colour-light.<name>" and
  "colour-dark.<name>" instead.

### Minor Version: Exolve v1.54.2: September 26, 2023

- Make exolve-from-text.js normalize a couple more common pdf-pasting flaws:
  remove end-of-line hyphens, and insert missing spaces before enums.

### Minor Version: Exolve v1.54.1: September 17, 2023

- When exolve-option: color-name:c is specified, override both light/dark
  mode colors. Override only ligh/dark mode if
  exolve-option: color-light/dark=name:c is specified.

### Version: Exolve v1.54: September 17, 2023

- Tweak dark mode code: allow exolve-options to tweak the colour choices used
  in dark mode, using options like
  `exolve-option: colour-dark-active-clue:khaki`.
- Move the code that sets the bg colour of the top clue to be the same as
  that of the puzzle parent (if sufficiently contrastive). Now this is done
  even in light mode. Add `exolve-option: no-smart-colouring` to suppress
  this.
- Do not fire a completion event when reloading from saved state.

### Version: Exolve v1.53: September 15, 2023

- Roll back the addition of explicit colours for 'active-clue-text'
  and 'currclue-text'. Too complex, better to inherit. We do deal
  better with dark-mode now, anyway.
- If the text font color is sufficiently bright (>= 200), then
  we enter dark-mode. We override a few colour choices in dark-mode.
  But we do not tinker with any colour set explicitly with an exolve-option.
- Introduce another div inside "curr-clue" called "curr-clue-inner". This
  now allows us to let the user specify a small amount of pixel clearance
  between the top of the grid and the bottom of the curr-clue.
- Allow this clearance to be specified with exolve-option `top-clue-clearance`.

### Version: Exolve v1.52: September 14, 2023

- Add more CSS overrides to fight blog-styling, this time to counter
  CSS from "ghost" hosting.
- Set enumLen in clues to be the number of cells if no enum is
  provided (eg, in American-style crosswords), unless the puzzle
  has diagramless cells.
- Add colours explicitly for currclue-text and active-clue-text
- Set curr-clue-width and control-panel-width to be the same
  to avoid some jumpy behaviour on small width displays.
- Tweaks to rendering of answers, scratchpad, links.

### Minor Version: Exolve v1.51.1: September 10, 2023

- Refactor exolve-embedder.html into exolve-embedder.js and a tiny
  HTML file.

### Version: Exolve v1.51: September 9, 2023

- Add `exolve-embedder.html`, which is a way to directly serve
  .puz and .ipuz files.
- Several new printing features and some printing tweaks:
  - Option to print a QR code.
  - Option to print the preamble below the grid.
  - Option to print the clues on a separate page.
  - Get smaller-page-widths to print correctly, at least in Chrome,
    by setting `zoom` to 70% if available printing width is less than or equal
    to 7 inches.
  - Deprecate `exolve-option: columnar-layout`: it never worked reliably,
    and getting rid of it simplified the code.

### Minor Version: Exolve v1.50.6: August 30, 2023

- Expose the scratch pad (renamed "Jotter") in the main menu.
- Remove underlines from main menu links (they show up on hovering).

### Minor Version: Exolve v1.50.5: August 7, 2023

- When there is a copyright message, include it in printing as well.

### Minor Version: Exolve v1.50.4: July 25, 2023

- Move the "Your entries are auto-saved..." message to appear in
  the Exolve sub-section, reducing clutter under the crossword.

### Minor Version: Exolve v1.50.3: July 15, 2023

- Make exolve-from-puz.js also read the "Notes" section and set it
  as exolve-preamble if it is nonempty.

### Minor Version: Exolve v1.50.2: July 7, 2023

- Make sure that .xlv-small-buton is not displayed when printing
  (by using a more specific CSS selector).

### Minor Version: Exolve v1.50.1: June 7, 2023

- Bug fix: When deleting older entries while managing local storage,
  first collect the entries to be deleted, then delete them. Otherwise
  we only delete partially, as window.localStorage is a live list.

### Version: Exolve v1.50: May 16, 2023

- Remove the Firefox-specific code that made pageinate() a no-op—it
  seems to work OK now.
- But in Firefox, use settings for the toggle "Shrink to page width"
  vs "Scale [100]" seem sticky. Add documentation that this should
  be set to "Shrink to page width."

### Version: Exolve v1.49: May 10, 2023

- When testing if the current input is a valid letter in a
  multi-char-letters script such as Devanagari, we need to check *all*
  the entered letters.
- Increase max chars per letter to 5 for Devanagari (from 4).

### Minor Version: Exolve v1.48.3: March 23, 2023

- Do not fire a completion event if there is not .frame Element
  (perhaps because it's a temp puzzle that has been deleted).

### Minor Version: Exolve v1.48.2: March 12, 2023

- If setColumnLayout() is called without the DOM rendering of the
  puzzle yet done, it gets duped when calculating the clues column
  width. Fix that by falling back to simply using the viewport
  width if this.frame's width is found to be 0.

### Minor Version: Exolve v1.48.1: March 8, 2023

- Slight tweak to the available width calculation in resizing clue
  column widths, for the case of embedded (not full-width) puzzles.

### Version: Exolve v1.48: March 7, 2023

- When already in the Notes section, return to the last cell in
  the grid if another Ctrl-/ is pressed. Restore scroll position
  when jumping back to the grid from the notes.
- Reduce clue-column widths progressively if the display is resized.
- Make the exolve-option `clues-at-right-in-two-columns be a no-op.
  We now always behave as if this were true.

### Version: Exolve v1.47.3: March 1, 2023

- Add option to skip printing the questions (in crosswords that have
  them).

### Version: Exolve v1.47.2: February 26, 2023

- Add support for `exolve-option: override-number-<name>:<value>` to
  overrride numeric properties that do not have their own dedicated
  `exolve-option` (such as `GRIDLINE`).
- Make `exolve-option` parsing be case-sensitive.

### Version: Exolve v1.47.1: February 24, 2023

- Remove the "notebook" background temporarily when copying notes
  as it looks weird when pasted into emails.

### Version: Exolve v1.47: December 19, 2022

- Allow '/' as a linked-clue-number separator.
- Make exolveFromText() work in the background using a Worker thread.
  It can take a lot of time for large grid sizes (such as 23x23). it
  now communicates its progress and results through postMessage().

### Minor Version: Exolve v1.46.5: October 25, 2022

- Bug-fix in exolve-player: A temp exolve puzzle created to figure
  out clue locations from the grid (when parsing .puz) hangs around,
  and leads to an ID conflict when the same .puz file is reloaded.
  Fixed by (a) Using a random temp ID, and (b) Calling .destroy()
  on the temp puzzle.

### Minor Version: Exolve v1.46.4: October 2, 2022

- Made the clue notes have a substantial min width, so that they can
  be clicked into.

### Minor Version: Exolve v1.46.3: September 25, 2022

- Add support for using Ctrl-\* to mark the current clue's notes with a
  \* prefix (without changing focus).

### Minor Version: Exolve v1.46.2: September 24, 2022

- Change clue-note tag from p to div to make it more compact.

### Minor Version: Exolve v1.46.1: September 24, 2022

- Set the title of the clue-notes element in JavaScript rather than through
  HTML-parsing of text that may potentially contain double quotes.

### Version: Exolve v1.46: September 23, 2022

- Bug fix: need to update the clue entry shown in the Notes panel even
  when the state goes from solved-to-solved but with a change. Now, just
  save the previous entry in the clue structure and compare the new one
  with that.
- Show the clue as a tooltip when the mouse is hovered over a clue's notes.

### Version: Exolve v1.45: September 22, 2022

- Reorganize the line of links under the crossword. It used to be:
  "Tools, Print, [Webifi], Bug, Exolve on Github". The "Tools" link
  has been renamed to "Exolve" (it is more general now). The "Bug" link
  (renamed to "Report Bug") and  the "Exolve on Github" link have been
  moved inside the panel that open up on clicking on the "Exolve" link.
- A new link called "Notes" has been added (described below).
- So the line of links now looks like: "Exolve, Print, Notes, [Webifi]"
  (shorter than before).
- Clicking on any of the three Exolve/Print/Notes links opens a panel
  underneath, *while also closing the previous panel that may have been
  open there.*
- Minor tweaks to documentation and UI labels (such as all hover-texts
  now consistently end in a period or some other punctuation mark.
- The Notes link lets you add/edit/view clue-specific as well as overall
  notes for the crossword. These notes are saved in the local
  storage along with the crossword state.
- The notes can be copied to the clipboard using the "Copy notes" button.
  Clicking on the "Email notes" button composes an email draft containing
  the notes. If the crossword includes contact email addresses (via a new
  `exolve-email` section) then the draft is addressed to those addresses.
- The notes can include a few features automatically, if desired (each one
  can be turned off with a checkbox). These are:
  - The solving order of the clues.
  - The solution entered.
  - The time at which the clue was solved.
- When solving a clue, if you type Ctrl-/ (Ctrl-Slash), then you are directly
  taken to the notes line for that particular clue, where you can edit the
  note or just read what you may have written. When no clue is selected,
  typing Ctrl-/ will take you the overall notes section.

### Version: Exolve v1.44: September 14, 2022

- If the solver changes a cell entry from a non-blank letter to a different 
  non-blank letter, then that changed letter is highlighted by showing in a
  different colour for a short while. This animation's start/end colours
  (`overwritten-start` and `overwritten-end`) and the duration
  (`highlight-overwritten-seconds`) can be configured with `exolve-option`.
- The default duration is 5 seconds. I have tried to keep the animation
  low-key.
- Setting `highlight-overwritten-seconds` to 0 will turn this off.
- This is motivated especially by competetion settings such as IXL where
  if a solver accidentally types over a cell then a visual indicator can
  save them from losing points.

### Version: Unnumbered minor tweak: September 8, 2022

- Chrome has a bug wherein after the first page load, window.print() does not
  conclude with an 'afterprint' event occasionally. So, just call
  handleAfterPrint() after calling window.print() as it can be safely called
  twice.
- Make the xlv-frame div be able to capture keyboard events with tabindex=-1
  (this makes it not a part of tab-navigation while still lets it capture
  keydown events). This is useful for catching Ctrl-B for printing, after
  clicking anywhere in the puzzle area, not necessarily within a grid cell.
- Add css rule for .xlv-frame:focus to not get drawn with a border/outline.

### Version: Exolve v1.43: September 7, 2022

- Create an Exolve.destroy() function, to be used by ExolvePlayer to
  remove window-listeners that would otherwise keep accumulating.
- Rename the Exolve constructor param "saveState" to "notTemp". When
  notTemp is false, apart from not saving state, also do not attach
  window-listeners (for resize/printing). This stops listeners from
  accumulating in Exet.
- In 3-column printing, minor tweak: minimize the sum of absolute
  diffs |diff12| + |diff23| + |diff13|.
- When printOnlyCrossword or when printAsIs is true for any exolve
  crossword on the page (matters when there are more than one), make
  handleBeforePrint() a no-op for all other crosswords on the page.
- Make print options background be transparent and color be "inherit"
  so that it looks OK in embedded settings such as blogs too.

### Version: Exolve v1.42: August 27, 2022

- Several printing fixes/improvements:
- Bug-fix: when printing just the crossword from a blog (or from widgets in
  general), the exolve stylesheet was (sometimes) not getting applied. Some
  browser bug (?) got triggered when the element containing the link tag
  for the stylsheet got moved. The code now does not move elements (only
  moves top-level text nodes), styling them to be invisible directly
  while printing.
- Add a "Print wysiwyg" button to allow printing without having Exolve
  do crossword-reformatting.
- Improve/fix printing layout: in 3-column modea, minimize the sum of
  two gaps: |col1 - col2| + |col3 - min(col1,col2)|.

### Version: Unnumbered minor tweak: July 26, 2022

- Do not display the xlv-clear-area strip when printing.

### Version: Exolve v1.41: July 18, 2022

- When treating '&' as a linked child indicator in a clue label, only do so
  if a numeric label follows.

### Version: Exolve v1.40: July 3, 2022

- Make the next/prev buttons in the top clue have vertical-align
  'text-top' rather than 'top' (the difference shows up when font
  size is increased).
- When parsing multiline exolve sections (such as exolve-preamble),
  also include any text on the section line itself.
- Lots more css tweaks, mainly to ensure blog themes do not encroach and
  override critical exolve css.

### Version: Unnumbered minor tweak

- Add buttonRow1 and buttonRow2 members to the Exolve object.

### Version: Unnumbered README tweak

- Add another customization example.

### Version: Unnumbered tweak: exolve-player fixes

- In Exolve player, if loading Webifi fails, turn it off (this happens
  on older Safari, where String.replaceAll() isn't supported, for e.g.).
- In Exolve player, delete old Webifi element.
- In Exolve, if useWebifi is false but the Webifi scripts have been loaded
  (as would happen in the ExolvePlayer context when parsing a new text file
  into a temp Exolve puzzle), do not load webifi, to avoid unnecessary
  console errors.

### Version: Unnumbered tweak: exolve-from-text fixes

- If a text line starts like a clue, but you already have a previous line
  that seems to start a clue, and the current line can conclude it, use the
  previous line, do not discard it. Eg, part of clue after newline starts
  with some number.
- Bugfix in exolve-player.html: kill ref to curr-clue-parent.

### Version: Exolve v1.39: June 20, 2022

- Allow enums like "(8, 2 words)", which do specify the entry length
  but skip providing word break positions.
- When either of "words" or "letters" is used inside an enum, allow
  it to be any subword beginning with w/l (i.e., allow wds, wrds, w,
  l, ltrs, lttrs, etc., but not wurds, latters, etc.).
- Update README.md.

### Version: Unnumbered tweak: move curr clue slightly

- Line it up with the grid perfectly if the grid is wide enough.

### Version: Exolve v1.38: June 12, 2022

- The clue shown above the grid was reposition on scroll events
  to stay visible. This implementation was quite flickery.
  Have changed it now to use CSS "position: sticky", which is
  MUCH smoother.
- The xlv-curr-clue-parent element is no longer needed as a result, and
  has been reomved (this impacts Exet too, addressed in Exet v0.71)
- We do need the clear space that xlv-curr-clue-parent used to create, so
  have replaced it with a new xlv-clear-area element.
- Slight tweak to a margin, and a few more CSS "!importants" to help
  embedding.
- Make createExolve() and the deprecated createPuzzle() return the created
  Exolve object.

### Version: Exolve v1.37: June 6, 2022

- Add exolve-options for font-family and font-size (to allow
  overriding Exolve's defaults for clues/preamble/etc., which
  are serif/16px).
- Sort the exolve-options section in README.md.
- Add "important" markers on a bunch of CSS rules to avoid
  weird spacings etc. when embedding in blogs.

### Version: Unnumbered tweak to exolve-from-text.js

- Deal with the text 'DOWN" being spliced to the preceding line.

### Version: Exolve v1.36: May 17, 2022

- For the specific error of not finding a child clue in a diagramless
  puzzles, throw a specifically formatted error that says,
  'Invalid child A17 in A15' or something like that.
- Why? We use diagramless puzzles to parse PDF text. Occasionally,
  there are puzzles where a linked child, if its number comes
  right after the parent's, is simply omitted. To recover from
  this, we catch the exception (in exolve-from-text.js) and
  parse it, and supply the missing child clue.
- console.log the stack trace when there is an exception caught.
- exolve-from-text.js:
  - Do the aforementioned missing-child tweak.
  - Don't treat the presence of 'see' by itself as a child RE!
  - Remove leading junk characters (such as bullets)
  - Insert newlines between clues that get stitched together.
  - Bugfix: expandLinkedGroups() needs to make a deep clone
    of the lights object.

### Version: Unnumbered tweak to exolve-from-text.js

- Insert newlines between clues that got spliced together, which is a common
  failure mode for pdf-to-text.

### Version: Unnumbered tweak to README

- Update Webifi section

### Version: Unnumbered tweak to exolve-player.html

- Always enable Wibifi in exolve-player

### Version: Unnumbered tweak to exolve-from-text.js

- When a linked clue's enum does not have parts, put in some
  special-case code to try the following splits: In two parts,
  6 = 3+3, 7 = 3+4 or 4+3, 8 = 3+5 or 4+4 or 5+3. In three parts,
  9 = 3+3+3. 

### Version: Unnumbered small change

- Locate the dir where exolve-m.js is loaded from and save it as
  scriptUrlBase (to be used for on-demand loading of other scripts,
  such as those needed for Webifi).

### Version: Unnumbered css tweak

- Oh, reduce that space from 6px to 4px

### Version: Unnumbered css tweak

- Add a bit more space between title and byline

### Version: Another unnumbered tweak to Exolve-player, April 29, 2022

- Minor styling changes

### Version: Another unnumbered tweak to Exolve-player, April 29, 2022

- Move the puzzle-specific divs up, above the "Links" section

### Version: Another unnumbered tweak to Exolve-player, March 30, 2022

- If a file is not successfully opened, clear the file input field
  so that it can be reopened 'onchange' after modifying w/h.

### Version: Unnumbered tweak to Exolve-player, March 30, 2022

- Add a Show/Hide current crossword button. The last crossword that
  you opened shows up again when you reload, and that can be a bit
  annoying. This lets you hide it (and show it again if needed).

### Version: Exolve v1.35: March 20, 2022

- Oh well, could not bear to see 404s and script-not-found errors in
  the debug console. OK, There are 3 ways to enable Webifi now
  (but without one of these 3, we will now *not* try to load the
  webifi scripts):
  - use the new exolve-option, "webifi"
  - include "webifi" as a URL param (this, as before, directly
    opens the webifi interface, without creating a toggle link
    in the puzzle)
  - actually include the webifi scripts in your puzzle file.

### Version: Exolve v1.34: March 20, 2022

- Add support for Webifi, an experimental feature that adds a
  command-line interface for interacting with a crossword. See details
  in [README.md](README.md#webifi).

### Version: Unnumbered tweak with a story: March 17, 2022

- Add grid connectivity check at the end in ecolve-from-text.js.
- This change really just has minor twiddles to exolve-from-text.js.
  But these changes are relics of an ambitious new feature that
  I had implemented with some nicely satifying algorithms, but one that
  is not going to be useful: inference of barred grids. It turns out
  that too many barred grids (hundreds) typically match a set of clues,
  and picking the right one visually is a hopeless task. Some details
  on the algorithms are in [this reddit
  thread](https://www.reddit.com/r/crosswords/comments/t7oy8r/comment/i128on2/?utm_source=share&utm_medium=web2x&context=3).

### Version: Exolve v1.33 March 15, 2022

- checkAll() and revealAll() were used as event handlers directly,
  which conflated their first args with the event object param. Created
  checkAllHandler() and revealAllHandler().
- checkAll() should not reveal ninas/explanations even when all the solutions
  are correct (it will continue to reveal annos).
- Exploit the "no-4x4-zeros" optimization even more to reduce complexity
  in exolve-from-text.js (there were some overlooked cases).
- This was needed as we now also try out different symmetries apart from
  the standard 180-degrees one. 90-deg/-90-deg/hor-flip/ver-flip.
- Since this can at times take some time, change the UI a bit to
  show a status message listing what grid-template/symmetry is getting
  tried out.
- Update exolve-player.html to use this new scheme.

### Version: Unnumbered tweak only to exolve-from-text, March 12, 2022

- Deal with grid inference when the grid is not derived from one
  of the 4 chequered starting points. Previously, we had hacked
  some limited leeway by clearing the chequered pattern only in a
  5x5 central area. Now, if the 4 chequered starting points do
  not yield a result, we also try the fully unchequered starting
  point.
- This last option is slower. It was *much* slower, but adding one
  trick has salvaged it to be viable: abort as soon as you find that
  setting the current cell to 0 will create the pattern:
    00
    00
- Dedupe inferred grids.
- Add several test files for grid inference.

### Version: Exolve v1.32 March 10, 2022

- Darned linked clue separators! Allow 'and' to be used as a separator.
- Instead of just 'a' or 'across', allow any prefix of 'across' as
  the non-space-preceded clue label qualifier. Similarly, for 'down',
  (also support 'dn'), 'back', 'up'. Leave 3-d as-is (ie, only exact
  2-letter codes ac/ba/aw/...
- Do clue-column indentation for linked clues properly: insert invisible
  text instead of doing complex indentation calculations.

### Version: Yet another unnumbered tweak, March 9, 2022

- Add exolve-maker from exolve-from-text.js.
- exolve-player.html: Add auto-hscroll to exolve specs block.

### Version: Another unnumbered tweak, March 5, 2022

- In the special case for parsing clue directions within linked clue
  specs (from the previous tweak), also allow & as separator.
- exolve-player: save/restore state using local storage so that the
  last opened puzzle shows up again on reloading.
- exolve-player: allow text files to be opened too.
- exolve-player: add a "Help" section.
- exolve-from-text: The 5x5-middle-area-clearing from the last tweak:
  don't do it if the width/height is too small!

### Version: Quick unnumbered tweak, March 5, 2022

- Handle some special cases in parsing clue directions within linked clue
  specs: allow a/d/across/down preceded by a space. This is to help
  exolve-from-text parse some newspaper crosswords.
- exolveFomText(): In chequerer templates, leave a middle 5x5 area
  blank to start with, to deal with the case that occasionally some
  lights are placed in rows/cols that are not aligned with the chequered
  template. Only look for such lights in the middle 5x5 (a likely area
  for such shenangans) to keep complexity in check.

### Version: Exolve v1.31 March 4, 2022

- Make exolve-id optional. We compute a hash of the unsolved grid and the
  clues to create an id now, if one is not provided. The hashing ensures
  that (for eg), with-solutions and sans-solutions versions of the same
  crossword get the same id.
- getAllCell() drops the last cell if it is the same as the first cell
  (for a linked group). This is fine if the enum for the clue does not
  count that cell twice (which is the norm for "snake" clues). But
  the enum can be and often is the length including that cell twice. Do
  not wanr about that. Do this by making the getAllCells() returned
  array have an extra boolean attribute called ".endsOnStart"
- Allow clue labels in linked groups to spell out direction names fully
  (like "4, 5Across" instead of "4, 5a").
- exolve-from-{puz,ipuz}.js: Remove the ",id" parameter for conversions—if
  no id is provided, the resulting Exolve specs won't have an exolve-id,
  which is now fine.
- exolve-from-text.js: New auxiliary code file for exolve-player. Provides
  the exolveFromText() function that figures out the whole grid from just
  the clues (as if it were a diagramless puzzle). There are some notes
  and caveats—please read the documentation in the file.
- exolve-player: Now uses exolveFromText() to convert text from an arbitrary
  crossword (eg, copied from a PDF) into an interactively playable puzzle.
- Reorganized the README file a bit.

### Version: Exolve v1.30 February 12, 2022

- Allow &amp; to be used as the separator between clue numbers in a linked
  clue. Remember the separator used, and use it when displaying too.
- Add `exolve-option: no-nina-button` that will suppress the display of
  the "Show ninas" button even if there are ninas. "Reveal all" will
  display the ninas and will also bring up the "Hide ninas" button. Hiding
  ninas will again hide the nina button when the option is true.
- Vertically top-align the next/prev button in the current clue.
- When a cell gets the same colour twice from ninas (for example, a cell
  at the intersection of two lights that are marked as ninas), create only
  one coloured overlay, so as to avoid double-colouring. Do the same for
  ninas (but not across ninas and colours).

### Version: Exolve v1.29 November 29, 2021

- Allow adding placeholder blanks next to any clue by appending one (or more)
  underscores to the clue.
- Bug-fix: if you click again on the current clue, focus should continue to
  be on the current cell if was there previously.

### Version: Exolve v1.28 November 9, 2021

- Change the default colour of the small arrow triangles in the active cell
  to white from mistyrose, making them a bit more visible.
- Make parseClueLabel() record the amount of leading whiespace, and give it
  a param to avoid skipping trailing comma/period. This is just to make it
  usable in multiple ways in Exet.
- If a clue direction is reversed (even if the parent in its linked group is
  also reversed), make its display label show the directional suffix (b/u
  in 2-D, ba, to, up in 3-D).
- Indent single-letter clue labels in the clue lists even when they have
  a directional suffix.
- Bug-fix: make clearCurr() actually clear all currently active cells in
  the corener cases of those cells belonging to multi-directional linked
  groups (including "snake"s).

### Version: Exolve v1.27 November 7, 2021

- Setting light-level ninas/colours had bugs, esp in 3-D. Re-implemented
  (now non-hacky!) how ninas/clours are stored as well.
- Always init clue object's "placeholder" and "solution"
- Do not throw fatal errors if reversals/ninas/colours are flawed.

### Version: Exolve v1.26 November 3, 2021

- Bug-fix: ninas and coloured cells were not working in 3-D crosswords.
  Fixed, along with some refactoring.
- Bug-fix: parseClueLabel() was calling "away" the reversed direction
  (now "towards") in 3-D.
- Keep the list of reversals around (transferring them to usedReversals after
  using) for Exet.

### Version: Exolve v1.25 October 28, 2021

- Kinda major changes in this release.
- 3-D crosswords are now supported!
  - See detailed documentation in [README.md](README.md#exolve-3d).
  - Use `exolve-3d` to specify the number of layers, and the displayed
    layer "parallelogram" appearance.
  - Use `exolve-3d-across`, `exolve-3d-towards`, and `exolve-3d-down` to
    specify the clues.
- You can reverse the orientation of any light now, with `exolve-reversals`.
  - Changes clue numbering.
  - We introduce suffixes "b" ("back") and "u" ("up") for reversed clues.
  - 3-D clues can be be reversed too. 3-D clues use these 2-letter suffixes:
    "ac" ("across"), "ba" ("back"), "to" ("towards"), "aw" ("away"),
    "dn" ("down"), and "up" ("up").
- Add left/up arrows in the active cell too, as cisual guides for reversed
  lights. In 3-D crosswords, for "up" use left and up arrows together, and
  for "dn" use right and down arrows together.
- The display positioning for these arrows was done with css relative
  positioning earlier, which was a mistake. Fixed now, changing to absolute.
- Lots of other refactoring for 3-D and reversals support.
- Bug-fix: use a separate css class other than `xlv-answer` for printer
  settings inputs (otherwise my 'Al Tricks' puzzle gets messed up!).
- Deal with two corner cases created by linking lights. When a light ends on
  the same cell where the next linked light starts, then that cell is now *not*
  counted twice.
- The second corner case can come from linking and reversals: if you link a
  sequence of lights (including some reversed lights) such that the last cell
  of the linked group is exactly its starting cell, then that cell is also not
  counted twice. Further, the interface lets you type letters in a loop along
  the sequence (as that seems to be the fun thing to do for this corner case).
  For backspacing (when erasing) cells in such a snake-swallowing-its-own-head
  loopy linked group, the interface stops the backspacing at the first cell.


### Version: Exolve v1.24 October 7, 2021

- Add a way to specify any particular font size to use when printing
  (apart from the canned options).
- Add a way to disable "fancy" printing (for eg, from Exet): just set
  puz.printAsIs = true in customizeExolve(puz).
- Reduce a few margins somewhat.

### Version: Exolve v1.23 October 6, 2021

- Allow printing "just the crossword" with Ctrl-b too (in addition to
  the button shown in the print panel). Useful if the print-panel is
  simply not displayed by choice. The Ctrl-b has to be entered after
  clicking on a grid cell or on a clue.
- Allow selecting text from the clues tables. Clicking on a new clue
  continues to switch focus to the first letter of that clue in the
  grid. However, now, if you click on the current clue itself in the
  clues table, focus does not go away, letting you copy its text.

### Version: Exolve v1.22 September 28 2021

- Printing tweaks and bug-fixes. Do 2-columns manually like 3-columns.
  Measure and fit more carefully. Avoid clipping at the bottom by
  inserting special, measured DIVs at the bottom of the first page,
  in each clues column.
- Add a "Print" link. Give controls for page size, margin, font size.
  Allow printing just the crossword (useful when the crossword is
  buried in some section of the whole page).
- Lots of nuances to this change, see the details in the updated
  [documentation](README.md#printing).

### Version: Exolve v1.21 September 20 2021

- Add a new, 3-column layout for printing (and creating PDFs). This is
  now the default layout when printing while there are any unfilled
  cells. This layout makes the grid larger (as it spans 2 of the 3 columns)
  and is easier to write into. This is implemented using code to figure
  out where to split the clues lists for balancing across three columns (as
  CSS does not handle this kind of columnar layout where an element spans
  multiple but not all columns).
- The 2-column layout (with the grid placed in the first column) continues
  to be the default for printing completed grids. This choice works well
  especially when there are annotations/explanations revealed, as it is
  more likely to get everything to fit within a single page.
- Add `exolve-option`s `print-incomplete-2cols` and `print-completed-3cols`
  to override the above defaults if needed.
- Unhighlight the current clue/cells before printing (and restore after
  printing).
- If there are span-specified ninas, make their colour appear in printing
  too (this was a minor bug) by adding a CSS rule for .xlv-clue to render
  the colour properly within that class when printing.

### Version: Quick unnumbered tweak

- Turn off any clues panel max-heights in effect from exolve-clue-lines when
  printing (otherwise clues might overlap in the printout/PDF).

### Version: Exolve v1.20 September 14 2021

- If a clue has multiple enum-like parts, use the *last* one.
- However, override that if there is an earlier enum-like substring
  that is immediately (or with intervening spaces) followed by "[...]"
  (which is a tell-tale start of the annotation part).
- Allow an empty "[]" to be placed to mark the end of the clue part
  for dealing with ambiguities and also for the corner case that
  the anno has to start with "[...]" without making the contents of
  the square brackets be treated like the solution. This used to
  require explicitly providing the solution (like
  "... clue (6) [WITTER] [t]WITTER") but can now also be tackled
  with "... clue (6) [] [t]WITTER". The empty "[]" is not shown in the
  clue or the anno.
- Bugfix: in the case when an anno is provided in a crossword
  without solutions, "reveal this" was clearing the cells (now doesn't).

### Version: Exolve v1.19 September 9 2021

- Bug-fix: blank lines in exolve specs mean grid height may be less than
  grid specs line span.

### Version: Exolve v1.18 September 6 2021

- Allow the cell size to be overridden via `exolve-cell-size: <w> <h>`
- Fire a custom JavaScript event of type `exolve` upon puzzle completion, with
  a `details` object that looks like this:
  - id: The puzzle id.
  - title: The puzzle title.
  - setter: The puzzle setter.
  - toFill: The number of cells to be filled.
  - filled: The number of cells filled.
  - knownCorrect: true/false.
  - knownIncorrect: true/false.


### Version: Exolve v1.17 August 21 2021

- Bugfix: when non-numeric labels are used for across/down clues, always create
  the correct clue index instead of just doing 'A'/'D' + label.

### Version: Quick unnumbered tweak

- Continued attempts to make multiline top clues evenly spaced: reduce font-size
  of xlv-small-button when in xlv-curr-clue.

### Version: Quick unnumbered tweak

- Remove bottom margin from xlv-small-button, making multiline clues (on top)
  evenly spaced.

### Version: Quick unnumbered tweak

- Gnav-light ordering for nodir clues had a small bug: it was always sorting on
  clue labels lexicographically. When cells are known, gnav-sorting should use
  cells.

### Version: Exolve v1.16 May 24 2021

- Create a separate 'colour-active-clue' (for the background colour of the
  currently active clue, in the clues list) instead of reusing 'colour-active',
  as the clue table may have a different colour scheme than the grid.

### Version: Exolve v1.15 May 20 2021

- Add exolve-option: show-cell-level-buttons that creates an extra row of
  buttons with these two buttons: "Check cell" and "Reveal cell"
- Delete obsolete exolve-widget\* code and documentation.

### Version: Quick unnumbered tweak

- Shorter warnings label

### Version: Quick unnumbered bug-fix

- checkConsistency() should be called before the customizer function. Messes
  up Exet otherwise.

### Version: Exolve v1.14 April 19 2021

- Add keyboard shortcuts Ctrl-q and Ctrl-Q for "Clear this" and "Clear all!"
- Detect and show warnings for unclued lights and enum-mismatches.
  - Add exolve-options to suppress: suppress unclued warnings if
    exolve-option "ignore-unclued" is set, and suppress enum-mismatch warnings
    if exolve-option "ignore-enum-mismatch" is set.
  - Do not generate missing clues warnings if there are nodir clues.
  - Do not generate enum-mismatch warnings if there are diagramless cells.

### Version: Exolve v1.13 April 10 2021

- Another minor update for Exet. Make NINA_COLORS a class member, and change
  the colours to be more common names.
- Minor bugfix in the recently updated redisplayQuestions().

### Version: Unnumbered minor tweak

- Use CSS for setting xlv-coloured-cell opacity. Change it to 0.25 from 0.2.
- Darken nina colors slightly to compensate.

### Version: Exolve v1.12 April 8 2021

- Implement exolve-colour the same way as exolve-nina: using a transparent
  div overlay.
- Bug-fix: for revealed ninas, it was the case that clicking a nina cell
  wasn't toggling direction. Fixed by making the grid-wrapper div have a
  higher z-index.
- Expose recolourCells(), redisplayNinas(), redisplayQuestions() as
  functions (for Exet).

### Version: Exolve v1.11 April 7 2021

- Make throwErr() show the error as an alert if the DOM element is not
  available to show it.
- Add an isColor() function. Use it for checking the validity of
  colours in exolve-nina, exolve-colour, exolve-option:colour-...
- Allow a specific colour to be optionally specified in exolve-nina.
- Allow the specified colour to appear anywhere in the list in
  exolve-colour, and also now in exolve-colour.

### Version: Unnumbered minor tweak to v1.10

- Make the def underline thicker, move it down a bit, and make it very
  slightly lighter by default than the solved/solution colour.

### Version: Exolve v1.10 March 28 2021

- Make the underline colour in a revealed definition and the solution text
  colour be the same as the "solved clue number" color, dodgerblue.
- Make these colours be configurable via colour-... exolve-options
  ('def-underline" and "solution").
- Use the solution colour in "incluefill" too (the placeholder blank
  used for orphan clues).

### Version: Exolve v1.09 March 21 2021

- Make the current-clue div above the grid have a max-height and an
  "overflow-y: auto". For outrageously long clues (or in Exet with clue + long
  anno), this avoids clipping the clue, presenting it in a scrolling box.
- Clicking on the setter/preamble too removes the highlighting of the
  current clue now (like the title does).
- Remove 'align-items:center' flex CSS setting for the top-level div. This
  has virtually no impact (as the title/setter are already centered, and
  the main grid/clues are governed by their wrapping div's flex settings)
  except that it helps some corner cases in Exet with narrow layouts.

### Version: Exolve v1.08 March 12 2021

- Add `exolve-option: allow-chars:<chars>` to allow special chars.
- Change the allow-digits option implementation to use the same mechanism
  as for allow-chars. In particular, get rid of the old use of -/~ as
  state-chars for 0/1. We not use unprintable chars as state chars for
  0/1/./?
- Use `&` as an escape char in grid specs, to allow entry of decorators and
  . and ? as entries, if added through allow-chars.
- If state is found in the URL hash, clear it from there (whether or not it
  is used) for a tidier appearance as well as to avoid generating an
  unnecessary second confirm-dialog if you then copy the URL from the browser
  and open in another window/tab.
- If an expllcit solution is provided in square brackets in the clue, turn
  off the "smart" checking that looks to see if the anno part following it
  begins with the solution (the smart code is there to avoid duplication).
- Tweak: limit the max width of the preamble (so that it doesn't protrude
  beyond the grid/clues in the common case of a wide screen and a 15x15 grid).
- Clean-up: back to max 80 columns code!

### Merge pull request #61 from eigenfoo-forks/the-the

- Fix "the the" typos.

### Version: Exolve v1.07 February 27 2021

- When scaling for available width, do not change the font size of the
  main body of text. Use the computed letterSize _only_ within the grid.
  This should make clues/preambles look better in mobile devices.

### Version: Exolve v1.06 February 26 2021

- Display the puzzle id and Exolve version after clicking the Tools link.
- Add an `exolve-maker` multiline section in which construction
  software (like Exet) can place some metadata. Such maker info, if found,
  is also displayed under the Exolve version after clicking the Tools link.
- Add exolve-maker sections when converting from ipuz/puz.
- Save the parsed enum part from each clue within the clue object (in case
  it is scrubbed with an asterisk, for Exet to grab it).
- Show the Exolve version as a tooltip when hovering on the "Exolve on GitHub"
  link.

### Version: Exolve v1.05 February 19 2021

- A couple of printing tweaks: do not print the current clue displayed
  above the grid, add a bit more margin under the preamble, and add
  a class called xlv-dont-print.
- Bug-fix: allow check/reveal to go to single-cell mode with a long
  click even when the cell is a diagramless blocked cell.

### Version: Exolve v1.04 February 11 2021

- In two-column layout, render clues panels to the right if
  `clues-panel-lines` option has been used.
- Also add an option (`clues-at-right-in-two-columns`) to force
  this behaviour.
- Add a "Layout" section in the README file.

### Version: Exolve v1.03 February 3 2021

- Reduce a bit of vertical spacing. Make some fonts (such as in the
  Tools/Report Bug/... line) smaller. The goal was to avoid the
  appearance of a vertical scrollbar for a basic 15x15 puzzle without
  a preamble, in a normal (i.e., mine!) laptop screen with width > about
  1900px and height > about 975px.
- Printing (using the browser's "Print" command or ctrl-P) now lays
  out the puzzle in a newspaper-like 2-column layout. The across clues
  panel starts out in the left panel itself, under the grid, and the two
  columns are of roughly equal height. This is done using CSS "column" layout.
- Add a new option, `columnar-layout`. When this option is specified,
  we render the puzzle in a newspaper-like columnar layout, using CSS
  "column"s (like in the printing layout described above). The number
  of columns is determined by the current width of the viewport (we
  assume that all of it is available to the crossword) and is adjusted
  if the window is resized. The number of columns can only be one of
  the following: 1 (which is the same as what we get without the
  columnar-layout option, when the available width is too small), 2, or 3.
- In the clues-panel-lines option, set style.maxHeight, not style.height.

### Version: Exolve v1.02 January 30 2021

- Make all clue list boxes (class "xlv-clues-box") have the same width
  (set to the max width among them). This looks nicer and makes sure there
  is vertical alignment when one of the clue list boxes (say Down) has
  shorter clues than the other (say Across).
- Add CSS so that we also show clues panels one under the other to the
  right of the grid if there is space (previously the clue panels would
  appear under the grid even if there was space for a single-column layout
  to the right of the grid).

### Version: Exolve v1.01 January 24 2021

- Extend the responsive rendering to smaller displays by allowing even
  smaller grid square dimensions (and with some CSS tweaks).
- Keep clues table headings in a separate div. This is especially
  useful when using the `clues-panel-lines option`, as now the heading
  will not scroll away with the clues.
- Allow "nodir" clues table as well as extra clue tables created using
  `---` to have their own headings. The heading is specified right
  after `exolve-nodir:` or `---`.
- When there is saved state in the URL as well as in the local storage,
  prompt the user to ask if they want to override the local storage state.

### Version: Exolve v1.00 January 20 2021

- Stop saving state in cookies. Stop including state in URL (but still provide
  URL for saving.sharing). Change the name of the addStateToUrl constructor
  param to the now-more-apt provideStateUrl.
- Create a saveState constructor param, defaulting to true. Can be set to
  false for creating throwaway grids such as previews.
- Provide an interface to see all the local-storage-saved states and delete
  some of them if needed. The interface also shows the amount of local
  storage used up in saved Exolve states.

### Version: Exolve v0.99 January 2 2021

- Save puzzle state in the browser's local storage (in addition to cookies).
- Make exolve-player create the puzzle id from a hash of puz/ipuz file contents
  for these formats. This + the above change means that we now save and
  recover state for these formats, when loading in exolve-player.
- Turn off URL-saving in exolve-player as it does not make sense.

### Version: Exolve v0.98 December 15 2020

- New file: exolve-from-puz.js: support for reading .puz
- New file: exolve-player.html: drag and drop any exolve/ipuz/puz file
- Put a * immediately after an enum to hide it.

### Version: Exolve v0.97 December 10 2020

- Make all lines <= 80 chars long (a step towards linting!).
- Allow exolve puzzle ids be arbitrary strings.
- Add support for reading the ipuz format.

### Version: Exolve v0.96 October 18 2020

- Minor changes: do not append a script element to the whole document for
  every Exolve puzzle. Instead append/modify to the frame element for
  that puzzle.
- Return status boolean from ClearAll() to know whether the user went ahead
  (for use in Exet).

### Version: Exolve v0.95 October 10 2020

- Skip the confirmation step if the confirmation message has been set to an
  empty string via exolve-relabel.
- Add sections exolve-force-hyphen-right`, exolve-force-hyphen-below,
  exolve-force-bar-right`, and exolve-force-bar-below. Each such section is a
  single-line section that contains a list of cells. This allows you to force
  the creation of separator hyphens/bars even if not indicated by the enums.

### Version: Exolve v0.94 October 4 2020

- Bug fix: in-clue-annos were not getting rendered properly in the current clue
  above the grid.

### Version: Exolve v0.93 October 4 2020

- A couple of quick fixes/updates:
- If there already are span tags in a clue, don't give up on in-clue-annos!
- s/darkblue/darkgreen/
- Add a do-not-erase param to checkAll()

### Version: Exolve v0.92 October 4 2020

- All "in-clue annos": "28 Replace bottles containing ~{questionable medicine}~ (7)"
  will underline "questionable medicine" as the definition when the solver
  clicks on "Reveal this/all".
- You can provide a custom class name to toggle for the in-clue anno.
- Create a javaScript API to add arbitrary text within a cell, `addCellText()`

### Version: Exolve v0.91 September 13 2020

- Very minor changes, all needed for the first release of Exet.
- Add an optional maxDim parameter to the Exolve constructor, to dictate
  displayed grid-sizing. Useful for creating smaller "preview" crosswords
  even when the available space is larger.
- Do not convert everything tyoed in the scratch pad to upper case.

### Version: Exolve v0.90 September 8 2020

- Add functionality to limit checking/revealing to just the current cell
  rather than the whole current light. This is done when there is a long
  click (500+ms) on "Check this" or "Reveal this." Caveat; this does
  not work on phones and tablets (I only tested on Android) as they deal
  with long-presses in some special way that I'll try to work with, at some
  point.
- Change the default background color of the current clue strip (shown above
  the grid) to 'white' instead of 'mistyrose' (the active clues in the clues
  lists still get the 'mistyrose'). This results in a more relaxed appearance
  (I should have realized this and made this change earlier!). Of course
  this can be customized too (`exolve-option: color-currclue:mistyrose` will
  restore the current colour scheme). When the current clue is an orphan, its
  background continues to be shown as 'linen' (which can be changed with
  `exolve-option: color-orphan:white`, for example).
- When there are multiple Exolve puzzles, use a running variable to set
  the index of a new one, rather than using the # of existing puzzles,
  as we might also need to destroy puzzles from a web page (for example,
  to show a preview).
- Allow under-construction grids to specify '?' as the letter in a cell.
  This is treated just like '0', except that a '0' signifies that the
  grid has cells where the solution has not been provided, but a '?'
  does not.
- Bug-fix: when the enum specified hyphenation in a child clue, and that
  child clue did not exist in the clues lists, we were hitting an
  uninitialized property.
- Separately track the solution to display for a clue from the anno to
  display. Wrao displayed anno in its own span. Wrap the text of the
  clue in its own span.
- Remove weird extra space between prev/next buttons in te current clue strip.
- When typing in the grid, let space-bar advance to the next cell.
- When typing in the grid, if an invalid character (such as punctuation) is
  typed, we were deleting the current entry. Don't do that (delete only
  with space or backspace or a new valid entry).

### Version: Exolve v0.89 August 31 2020

- Add "conf" parameter defaulting to true, to revealAll(), checkAll(),
  clearAll(). Useful for programmatically revealing/checking/clearing
  all cells without creating a confirmation dialog.
- Follow the order used in the puzzle specs among across/down/nodir clue lists
  for rendering them. Also use that order for choosing the direction when
  toggling.
- Allow some across/down clues to be "deleted" in the sense that they will not
  get highlighted as we go through the clues. The use-case is for omitting some
  across/down clues that are completely subsumed by some nodir clues (See
  exolve/issues/37). To mark a clue as deleted, specify it as * after its
  clue number.
- Add more indentation space for clue labels that are not
  numbers/digits/letters.
- Bug-fix: setting the "left" attr of curr-clue-parent was getting skipped
  in a corner case.

### Version: Exolve v0.88 August 19 2020

- Make *all* messages/labels/hover-texts customizable through exolve-relabel.
- Add decorator "~" that marks as cell as "skipped-number" cell. This should
  be used to not assign the normal number to a cell that starts an across or
  down clue (that number will get assigned to the next cell that starts a clue).
  Can be used to to create specialty grids with unclued lights or lights
  clued in special ways. This can also be used to create non-numerically-
  labelled lights, as an alternative to hide-inferred-clue-numbers.
- Better clue panel scrolling when clues-panel-lines is used: instead of
  scrollIntoView(), we just scroll the clues panel by the needed amount.

### Version: Exolve v0.87 August 16 2020

- Some CSS protections for styles that get inherited when embedding. In
  particular, box-sizing for the clue number column TD in clues lists
  should not have 'box-sizing: border-box' as we want to exclude the
  padding from its 2ch max-size.
- When keeping the current clue visible while scrolling, allow for
  fixed/sticky-positioned navbars at the top by adding a visTop param
  to the constructor, that clients can optionally pass as the height of
  any sticky nav bar at the top.
- Fixed bug in option clues-panel-lines.

### Version: Exolve v0.86 August 15 2020

- When going to next/prev clue from small-button clicks on the current clue
  strip, don't jump focus to a placeholder input in the clues list.
- After dialogs (etc.), set focus back to gridInput based upon whether
  gridInputWrapper.style.display is not 'none' (rather than from usingGnav: we
  could be !usingGnav but still have some active cells).
- Add a CSS style rule for setting font family and font size (same as grid
  letter) for the outermost .xlv-frame element, so that when embedding we do
  not inherit weird fonts unintentionally.

### Version: Exolve v0.85 August 12 2020

- Increase font size of clue numbers in grid cells by 1 point.
- Don't use sonme random keycode to represent "shift-tab": pass a boolean to
  indicate "shift"
- Diagramless bug fix: active clues were not getting shown even in the
  non-diagramless parts of the puzzle, even when their start cells were
  specified.
- Complain about invalid chars if found in grid spec.
- Found and fixed another couple of Diagramless corner case bugs:
  - extendsDiagramlessA/D() were incorrectly ignoring whether the previous cell
    ended in a bar.
  - Tab-navigation with non-diagramless adjoining diagramless was broken
  - Simplified diagramless gnav: it now happens in units of consecutive cells
    when possible, instead of single cells.
- Found and fixed a bug in jigsaw "reveal this" from the clues list side that
  had sneaked in probably with v0.84.
- Shorten "Diagramless" to "Dgmless"

### Version: Exolve v0.84 August 7 2020

- Major refactoring to address the following problems that were roadblocks
  in getting Exolve used within arbitrary websites without conflicting with
  the site's own JavaScript and HTML:

  - There were lots of globals in the JavaScript.
  - HTML ids and class names were not distinctive.
  - You could only have one puzzle within a single web page.

- With this release:

  - There are only the following globals created or used by the JavaScript code,
    all but one having a distinctive name unlikely to collide with anything:
    Exolve, exolvePuzzles, createExolve, customizeExolve, and createPuzzle.
    - createPuzzle() has been retained (though marked deprecated) as it is
      used by all existing old Exolve puzzle files.
  - All HTML ids and class names begin with "xlv".
  - You can have multiple puzzles within the same web page.
    - You can place a puzzle within a specific container (such as a DIV) by
      passing the container's HTML id at puzzle creation time.
    - Or you can just have create puzzles get appended to the end of the page.
    - Each puzzle on a page can use its own oprions (such as colours) and can
      have its own customization, if needed.

- Existing puzzle files should continue to work, with one exception: if you
  used customizePuzzle() in the past, and/or you added supplemental CSS rules,
  you would have to update those things.
  - Use customizeExolve(puzzle) now, instead of customizePuzzle. The puzzle
    object has all the components of the puzzle (instead of them being globals).
    Some of the names of the puzzle components have changed (mostly shortenings
    of very long names).
  - For updating CSS rules, please note that all class names and HTML ids now
    begin with xlv. Class names are simply the old names prefixed by "xlv-".
    Use class names in CSS rules instead of ids, preferably. The ids are
    puzzle-specific and use prefixes like "xlv1-", "xlv2-", etc.

- Bug-fix: for languages with multi-character compound letters (such as Hindi),
  automatically inferred clue solutions were not getting set correctly.
- Add some space between exolve-credits-generated lines via CSS.

### Version: Exolve v0.83 August 3 2020

- Refactoring, essentially no change in functionality. About 1500 fewer bytes.

### Version: Exolve v0.82 August 2 2020

- With Exolve puzzles embedded inline (not via iframes) in sites, we have
  to deal with location-hash-parts that are not Exolve state. Modified
  state parsing to now try the cookie if there is a location hash but its
  parsing fails.

### Version: Exolve v0.81 July 30 2020

- Move the current clue strip up a bit to clear the top of the grid or top
  of the active cell (depending upon whether it is in its normal position
  or scrolled position).
- Set font family for small-print (otherwise it gets inherited and looked
  bad in Blogger).
- Do not set location-hash state when used in an iframe widget.

### Version: Exolve v0.80 July 20 2020

- Supporting code and documentation for creating Exolve widgets.
- Set some cookie attributes to allow websites to use Exolve code served by a 
  different site.
- Some crossrefs in README.md.

### Version: Exolve v0.79 July 10 2020

- Changes to make puzzles more responsive on mobile devices.
  - Set the grid size and clues panel sizes depending upon the viewport size.
  - Most of the time, the user will not have to "pinch" to size, the UI
    should be correctly sized already.
- If the 'outermost-stack' div already exists (old html file, likely),
  replace it with current HTML.

### Version: Exolve v0.78 June 30 2020

- If an HTML element with the id "exolve" is present, insert the puzzle
  within it.

### Version: Exolve v0.77 June 20 2020

- In puzzles with solutions, we now automatically add to the anno (or create
  an anno consisting of) the solution to the clue, derived from the grid
  letters and the enum (for spaces, hyphens, etc.). For orphan clues,
  the solution gets placed inside the placeholder blank slot instead of
  the head of the anno.

- This would have meant that if in an older grid the solution was explicitly
  included in the anno, it would have got duplicated. So, the code does check
  to see if the solution string (punctuation/markup notwithstanding) is present
  at the head of the anno, and avoids duplicating it if so. If the solver wants
  to present the solution in some other way, they can suppress the automatic
  addition of the solution to the anno by adding
  this line to the puzzle specs:
    exolve-option: no-auto-solution-in-anno
  This option only suppresses the solution getting added to the anno appearing
  after the clue. The solution does still get added to the placeholder blank
  slot of an orphan clue, upon "Reveal this," even with this option.

- If a clue does not provide its enum (using "(?)" or "(one word)" for eg),
  the setter can still provide its correct solution in square brackets,
  at the beginning of the anno. For example,
  "[A] Lack of understanding (?) [NO CLUE]"

- For orphan clues (such as in a jigsaw puzzle), if the solver is navigating
  in the clues list having clicked there last (rather than the grid), then
  we now make "Reveal this" reveal the current clue rather than the current
  light in the grid.

- The styling of the anno is now normal monospace instead of italic. The
  solution text within the anno is bold monospace (and has the class name
  "solution" for use in css overrides if desired).

- Backspace now does not go back beyond a light boundary (except in linked
  clues).

### Version: Exolve v0.76 June 13 2020

- Allow 'exolve-preamble' as an alias for 'exolve-prelude' as "preamble" is
  more commonly used in crosswordese.
- Add 'exolve-postscript' section to add a section at the bottom of the puzzle
  panel. This can be used, for example, to add nav links.
- Add option to allow exolve-question to not convert all answer letters into
  uppercase (for long-form answers, for example). This is done by optionally
  including the phrase "[lowercase-ok]" (without the quotes) immediately after
  the enum specified in the question.
- When exolve-submit is specified, allow submitting partial solutions too,
  but with an extra warning in the confirmation dialog.

### Version: Exolve v0.75 May 28 2020

- Add support to completely customize the colour scheme of the puzzle by
  using options like "exolve-option: color-button:blue".
- Add support for specifying orphan-clue to grid-clue (and/or or grid-cells)
  mappings: eg., in a nodir clue like "[P] Some clue (4) [4d]"
- Tweak linked clue indentation a little for non-numeric labels and for Firefox.
- Bug fix: HTMLCollection is not iterable on Edge, fixed in displayNinas()

### Version: Exolve v0.74 May 26 2020

- The latest version of Chrome adds a black outline on focus to #grid-input,
  which does not look that great. Add css to counteract.

### Version: Exolve v0.73 May 25 2020

- Bug fix: "catch" needs a paramter (IE/Edge require it strictly).
- Make the grid-input text invisible, as not matter how much I tweak
  its alignment with the underlying svg text in the cell, there is
  still some doubling effect seen in some platforms. 

### Version: Exolve v0.72 May 14 2020

- No functionality change. Only some optimizations: use object references
  when possible, instead of deindexing arrays with the same indices
  repeatedly.
- Change the example crossword in exolve.html and exolve-m.html to
  something smaller and simpler.

### Version: Exolve v0.71 May 7 2020

- Bug-fix: Unicode property escapes in regexpes (added to the code in v0.70)
  do not work on some browsers such as Firefox (support is coming soon though).
  Exolve was failing on Firefox because of this, even for English. Fixed so
  that it only fails for non-English, and that too with a useful error
  message.

### Version: Exolve v0.70 May 7 2020

- Added support for non-English languages:
  - exolve-language: &lt;language-code&gt; &lt;Script:gt;
    [&lt;max-char-codes-per-letter&gt;]
  - Required significant changes (but everything should be backward-compatible)
    in how we check inputs, how we specify the grid, how we save and restore
    state.
- Non-English languages made a known issue slightly worse: the current grid
  letter was getting rendered in a slightly blurry way, because of a slight
  position mismatch between the cell-text and grid-input. Tweaked a bit to
  improve.
- Added an exolve-relabel section that can let you change the text of any
  button (and any HTML element with an id). This should be particularly useful
  for non-English crosswords.

### Version: Exolve v0.69 May 5 2020

- When a non-numerically labeled across/down clue or a nodir clue can be
  ascertained to point to an unclued light (because its start cell or all
  its cell locations have been provided), we coalesce them now.
- Documentation tweaks.
- Typing answers takes the focus away from the grid now, allowing tab
  navigation.
- We start out without usingGnav=true now.

### Version: Exolve v0.68 May 1 2020

- Bug fix: on Safari, setting selectionEnd moved focus. When setting up
  the placeholder for an orphan clue at the top, we should not set selectionEnd
  in the placeholder in the clue in the clues table.

### Version: Exolve v0.67 April 18 2020

- Bug fix: For a non-numeric clue label (say, "P") with specified grid-position,
  there were a couple of places where the code tried to deindex a non-existent
  clue index like 'AP' or 'DP'.
- Now allow "regular" clue numbers like 16a, 42a, 5d, and 17D in exolve-colour
  and exolve-nina (apart from A16 and D17 as previously allowed).

### Version: Exolve v0.66 April 16 2020

- The chessboard notation breaks down when there are more than 26 columns.
  Extend it to allow squares to also be specified using an explicit row number
  and column number, like "r12c33" or "c33r12" (both are allowed). Row numbers
  are counted starting from the bottom row at 1, going upwards. Column numbers
  are counted starting from the leftmost column at 1, going towards the right.
- In exolve-nina and exolve-colour, also allow entire lights to be specified,
  like "A12" and "D42".

### Version: Exolve v0.65 April 15 2020

- Create all the puzzle HTML in the init() function, so that the HTML file
  looks much simpler. Future HTML changes are going to be made through
  js. But keep the code backwards compatible (if the html already has an
  'outermost-stack' element, just use it).

### Version: Exolve v0.64 April 13 2020

- Allow grids without any clues at all.

### Version: Exolve v0.63 April 6 2020

- Mention that placeholders will be cleared in the second "clear all" in
  the confirmation dialog for the first click on "clear all" 
- Allow enums to also use periods.

### Version: Exolve v0.62 April 5 2020

- Add an input handler for answers (otherwise we were stealing focus to the
  last answer on Safari).
- Fix cursor jumping in the scratch-pad.

### Version: Exolve v0.61 April 2 2020

- Clicking/tabbing in placeholders in clues table now keeps the focus there.
- "Clear this" now respects crossers even when the current grid light does not
  have a clue.
- Add tooltip to "Clear this" to let users know about the second click for
  needed for clearing full crossers.
- Placeholders can be forcibly cleared with a second click on 'Clear all' when
  there any orphan clues with placeholders. And for such puzzles, a tooltip
  on 'Clear all' lets the user know of this functionality.

### Version: Exolve v0.60 April 1 2020

- For orphan clue placeholders, use middle dots (···) instead of question marks
  (???) so that filled placeholders can more readily be visually distinguished
  from unfilled ones.
- Minor bugfixes for linked clue number rendering, when the linked numbers
  are non-numeric.

### Version: Exolve v0.59 April 1 2020

- Do proper styling of clue numbers for linked clues: let them spill into
  the clue column, and indent the clue column.
- Enable 'clear this' button if there is an anno (just like 'reveal this')
- In 'reveal/clear this' set/reset clue solved state and colour even for
  orphan clues.

### Version: Exolve v0.58 March 26 2020

- Go back to using old var names such as currentRow, as some customizePuzzle()
  scripts depend on them.
- Add a test (test-customize-puzzle.html) to make sure we do not change these
  names going forward.
- Increase max allowed grid size to 100.
- Add the following new exolve-options:
  - grid-background:[html clolor]
  - offset-left:[x]
  - offset-top:[y]
  The offset-left and offset-top options allow you to move the position of the
  grid (for example, if you want to paint additional artwork around the grid,
  using customizePuzzle().
- Add an exolve-credits section (repeatable).
- Expose numCelldFilled as a global (numCellsToFill is already there)

### Version: Exolve v0.57 March 25 2020

- Only allow manually setting/unsetting a clue's "solved" state for clues
  that do not have all cell locations known.
- When clicking on a black cell or the title (to unhighlight active cells),
  also unhighlight active clues.

### Version: Exolve v0.56 March 23 2020

- Mainly a revamp of tab navigation, to take into account various cases
  involving diagramless cells, clues without cells specified, etc.
- When on a diagramless cell or a cell without a known clue, the clues strip
  will now cycle through only "orphan clues" with the < and > buttons in it.
- Darken the current cell more than the rest of the active cells.
- Add small triangles to indicate the current direction. Unobtrusive and
  harmless (perhaps reassuring) normally, and quite useful on diagramless cells.
- Allow clicking on clue numbers in the clues lists, to manually toggle "solved"
  state (i.e., the light-blue colour). Useful for jigsaw puzzles.

### Version: Exolve v0.55 March 9 2020

- Add prev/next clue buttons in the current clue strip, helping navigation
  on mobile devices where tab/shift-tab is not doable.

### Version: Exolve v0.54 March 5 2020

- Bugfix: focus on placeholder in a clue only if it actually exists!

### Version: Exolve v0.53 March 5 2020

- Turn on orphan-clue placeholder enrtry areas even if diagramless cells are
  present--just turn off the copy-from-placeholder buttons (as only one cell
  will be active if it is diagramless).

### Version: Exolve v0.52 March 4 2020

- Bugfix: tab-navigation in the clues list also moves focus to the placeholder
  input area, if present.
- Add hide-copy-placeholder-buttons option to not show copy placeholder buttons
  if desired.

### Version: Exolve v0.51 March 3 2020

- Allow tab/shift-tab for lights even when they do not have a known clue
  associated.
- Use a shorter separator string for saving state (but support the older one
  too).
- For nodir clues without cells specified, create placeholder text-entry areas.
  Also add buttons to transfer into active cells.
- Bugfix: only if a tab/shift-tab is usable for navigation do we now prevent
  default browser behaviour.
- Bugfix: When entering answers, do not make the cursor jump to the end.

### Version: Exolve v0.50 February 24 2020

- Bug fix: revealAll() did not work properly for non-square grids.

### Version: Exolve v0.49 February 17 2020

- Handle tab and shift-tab across clue directions (including nodir).
- Allow backspacing across linked clues.

### Version: Exolve v0.48 February 14 2020

- Bugfix: Handle the case of a linked clue ending and ressuming on the same
  cell.

### Version: Exolve v0.47 February 12 2020

- Minor bugfix: activateCell() could make one unnecessary call to itself through
  toggleCurrentDirection() (making the activeCells array sometimes go bad).

### Version: Exolve v0.46 February 8 2020

- If an entry is fully prefilled, reveal its anno upon first rendering the
  puzzle.

### Version: Exolve v0.45 January 3 2020

- Bugfix: number-of-cells-filled computation had become buggy with v0.44.

### Version: Exolve v0.44 January 2 2020

- Allow crosswords with single-digit numeric entries. To do this, the
  exolve-option, "allow-digits" must be specified.
- For a crossword with solutions, it cannot be the case that all solutions
  are 0s (even if allow-digits is specified). Such a grid is correctly
  given the better interpretation: that it is a grid without solutions provided.

### Version: Exolve v0.43 December 1 2019

- Bug fix: mark linked child clues as filled by looking at their parent.

### Version: Exolve v0.42 December 1 2019

- Bug fix: when there is a linked clue but the linked child clue is not
  explicitly provided (as "13 See 10" or something like that), there was a bug
  that disallowed typing beyond the first letter of the child clue.

### Version: Exolve v0.41 November 20 2019

- Bug fixes in clearCurrent(), checkCurrent(), revealCurrent(): corner cases
  for when to show clues state as filled/not-filled.
- Bug fix to enable reveal button when there is available anno, even for an
  orphan clue.

### Version: Exolve v0.40 November 19 2019

- Bugfix: updateClueState() had a bug with orphan clues.

### Version: Exolve v0.39 November 19 2019

- When a light is filled in fully, change the colour of its clue-number. The
  colour is chosen to be a light shade of blue so that:
  - unsolved clues show with darker numbers
  - shade of blue not green as green may be construed as "correct"
    and we're not checking correctness
  - using a checkmark instead of changing the colour has tedious issues (either
    shift the clue text to make room, or worry about clipping/eclipsing).
- Minor tweak to the width of the current clue shown atop the grid,
  done to make sure that it is not too narrow in smaller puzzles.
  When too narrow, long clues for the top grid rows were obscuring
  the top rows.

### Version: Exolve v0.38 November 13 2019

- Bug fix: Don't use parses enum-len == 0 to test if we should set successors in linkd clues.
- Set wordEndAfter/Under, hyphenAfterUnder even at grid edges, if the setter has done that
- Render wordendAfter/Under bars only when there is a next light
- Render only half hyphens at grid edges

### Version: Exolve v0.37 November 10 2019

- Adding a line between clues that starts with --- starts rendering a new table of clues
- Support for 3d (and 4d!) puzzles:
  - In a nodir clue, allow all cells that comprise the clue to be specified
  - Generalize the notion of 'current direction': it can now be 'A' or 'D' or the clueIndex of a nodir clue

### Version: Exolve v0.36 October 22 2019

- Fixing a slight/silly issue from v0.34: need to set "max-width" (not "width")
  for #clues, so that we do not force that size on mobile.

### Version: Exolve v0.35 October 22 2019

- Functionality fix: Now, the "Clear this" button at first only clears letters
  that do not cross other fully filled lights, if there are any. If there are
  none (i.e., if all remaining letters in the current light also cross other
  fully filled lights), only then will these remaining letters get cleared.

### Version: Exolve v0.34 October 22 2019

- Make "Clear this" behave incrementally, clearing non-crossing squares first,
  if there are any.
- Set a css width for #clues. Only impacts the rare case (but one that I am
  running into for a grid) when there is an across section, a down section,
  *and* a no-dir section. In that case, the specified width will make the no-dir  section wrap over (otherwise the entire clues panel wraps over and goes
  under the grid).

### Version: Exolve v0.33 October 16 2019

- Retain the order of clues provided within Across/Down/Nodir sections (even
  if the order is weird: the setter probably intends it).
- Allow non-clue filler lines in Across/Down/Nodir sections (any lines that
  cannot be parsed as clues and that precede a clue). These lines are simply
  displayed—they can be used as headings of subsections within clues, or extra
  notes/instructions, for example.

### Version: Exolve v0.32 October 14 2019

- Bug fix for an edge case: if a clue contains html tags that close beyond the
  enum part (eg, "5. &lt;b>Clue (4)&lt;/b>"), then the closing tag should be
  a part of the clue text, and it should not be misconstrued as the beginning
  of an anno.

### Version: Exolve v0.31 October 13 2019

- Remove &lt;hr/> and one &lt;br/> from under grid-panel.
- Allow comments in the puzzleText area (anything starting with "# ").
- Ignore blank lines in puzzleText.
- Switch to a CHANGELOG.md file instead of adding release notes to README.md.

### Version: Exolve v0.30 October 10 2019

- Add code in createPuzzle() that calls the function customizePuzzle() if
  such a function exists. This can be used by setters to add custom
  functionality as well as custom look-and-feel (for example, insert some
  html elements). Such customization will be easier to maintain in the face
  of newer Exolve versions, as opposed to hard-coded changes to the html.

### Version: Exolve v0.29 October 8 2019

- Do not render any conrols/buttons/questions when printing: try to get
  the grid and all the clues fit on one page.
- Use the "zoom" css attribute (non-standard, but works on Chrome and
  Edge, I think), to slso try to fit on one page when printing.
- Minor fix: add spaces around the slash introduced for replacing &lt;br&gt;
  in v0.28.

### Version: Exolve v0.28 October 7 2019

- If the clue contains &lt;br&gt; tags, replace them with "/" for use in
  the "current clues" strip (which has limited available vertical space).

### Version: Exolve v0.27 October 7 2019

- Add a scratchpad, along with an option to shuffle its contents (or
  the selected text in it, if something has been selected).
- Rename the "Controls" toggle to "Tools." The scratchpad is also now
  toggled with this link.

### Version: Exolve v0.26 September 29 2019

- For long answers, use textarea instead of text.
- Change colour of prefilled entries to blue: easier to distinguish from
  black, and also consistent with the colour of hyphens and word-breaks.
- In a prefilled cell, any input now moves to the next square.

### Version: Exolve v0.25 September 28 2019

- "Check this" and "Check all" now behave (respectively) like "Reveal this"
  and "Reveal all" if no errors are found.
- Add "!" as a cell decorator, indicating that the cell should have its
  solution letter pre-filled (and not editable).

### Version: Exolve v0.24 September 26 2019

- Stop auto-jumping to the next light after finishing entry in one.
- Provide tab and shift-tab to navigate to the next/prev.
  clue in the current direction.
- Provide a Controls link to toggle list of keyboard controls.
- Hit Enter to toggle current direction.
- Reveal/Clear This now also show/hide anno for the current clue.

### Version: Exolve v0.23 September 19 2019

- Move the copyright etc. line to go under the light "saving" text
  and be left- instead of right-aligned for the following reasons:
  - It was cluttered when this was right between the grid and the control
    buttons, making accidental clicks more likely.
  - The cluttered view also looked, well, cluttered.
  - Right-aligning while not being a child of the grid made it hard
    to right-justify flush under the grid, making it look odd for
    non-15x15-sized grids in particular. Now it fits nicely, and also
    makes it more likely that people will read the "saving" text
    that is now right above it.
- Also fix buf where the initial rendering of the current clue was
  sometimes too narrow.

### Version: Exolve v0.22 September 14 2019

- Only put "Orphan" clues in what was called the "all clues bowser."
  Orphan clues are those covering diagramless cells, or whose grid
  location has not been specified.

### Version: Exolve v0.21 September 14 2019

- Add feature (exolve-colour/exolve-color) that lets you colour specific
  cells.
- Reduce bar width slightly, in barred grids.
- Bug fix in barred grids (light spans could be incorrect in certain cases).
- Bug fix when using clues-panel-lines, scrolling the clue into view used
  to scroll the current light out of view sometimes.
- In a barred grid, there is no background visible to click on. You can
  click on the grid title to unhighlight the current clue now (for
  printing, for example).

### Version: Exolve v0.20 September 2 2019

- Move clue numbers one pixel up and one pixel to the left, to clear them
  away more from entered letters.

### Version: Exolve v0.19 August 25 2019

- Ignore a trailing period after a clue number as just a punctuation mark.

### Version: Exolve v0.18 August 23 2019

- Fix bug that did not let you click on circled squares.

### Version: Exolve v0.17 August 23 2019

- Always save the state in the URL. There are some reports of cookie-based
  state getting lost, unfortunately, so relying more explicitly on URL-based
  state seems like a good thing.
- Move the copyright div outside of grid-parent, so that when it gets too
  wide it does not move the grid. Also, make the text in the copyright div
  wrap around.

### Version: Exolve v0.16 August 17 2019

- Load state from url-hash first, so that even if cookie is lost, you can
  recover state. Add explicit note about state getting saved automatically, and
  also provide a URL that includes the current state in url-hash as a fallback.
- In exolve-question, allow enums to be followed by the asterisk (like "Enter
  your name: (40)\*") to indicate the size needed for the answer box without
  actually displaying the enum.

