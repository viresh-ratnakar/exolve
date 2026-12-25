# Exolve

## An Easily Configurable Interactive Crossword Solver

### Version: Exolve v1.75.4, December 24, 2026

Exolve can help you create online interactively solvable crosswords (simple
ones with blocks and/or bars as well as those that are jumbles or are
diagramless or are 3-D, etc.) in any language.

The file [exolve.html](exolve.html) contains *all* the code you need: just
make a copy and then replace the part that contains the example grid with your
own puzzle specification, starting at the `exolve-begin` line and ending at the
`exolve-end` line.

The files [exolve-m.js](exolve-m.js), [exolve-m.css](exolve-m.css), and
[exolve-m.html](exolve-m.html) (you would probably rename a copy of
this to `your-puzzle-name.html` and edit it), have the same  content as
[exolve.html](exolve.html), except that it is split into separate parts:
JavaScript, CSS, and HTML (including the puzzle specification), This allows the
JavaScript and CSS to be reused across multiple puzzles.

Another simple option is to just use the
[exolve-m-simple.html](exolve-m-simple.html) file: this is essentially a copy
of [exolve-m.html](exolve-m.html), but it does not require you to host the
[exolve-m.css](exolve-m.css) and [exolve-m.js](exolve-m.js) files, as it
links to their latest copies on a website that I maintain, hosted on GitHub.

In late 2025, I set up a free, no-strings-attached crossword hosting
service called [Exost](https://xlufz.ratnakar.org/exost.html). You can upload
crosswords to it from its own site, or from Exolve Player, or from Exet.

Yet another option is to embed the Exolve puzzle within arbitrary web pages
(like blog posts) in a "widget". See the details in the
[Exolve widget](#exolve-widget) section.

The [Exolve Player](https://exolve.app) web app can be used to play crossword
files in several formats (including .puz, .ipuz, and even just the clues copied
from a PDF in many cases). An easy-to-remember URL for this web app is
[exolve.app](https://exolve.app). Exolve Player can also be used to export to
Exolve, .puz, and .ipuz formats.

You can also use the file [exolve-embedder.html](exolve-embedder.html) to
serve .puz and .ipuz files using Exolve. See the details in the
[Exolve Embedder](#exolve-embedder) section.

Here is an example of the puzzle specification:

```
exolve-begin
  exolve-width: 5
  exolve-height: 5
  exolve-grid:
    HELLO
    O.A.L
    WORLD
    L.G.E
    STEER
  exolve-across:
    1 Greeting (5)
    4 Earth (5)
    5 Guide (5)
  exolve-down:
    1 Emits cry (5)
    2 Big (5)
    3 More ancient (5)
exolve-end
```

The format is very simple and uses plain text (but the parsing code is
also occasionally simplistic and not very forgiving, so please do go through the
format documentation). The setter has the option to provide solutions (as in the
example above), or to just use 0 to indicate a cell that needs to be filled
(i.e., is a part of a "light," in crossword terms).

### Testing

A whole suite of `test-*.html` files is also available in this directory. They
serve both as release tests and as working examples of most Exolve features.

To run the entire automated test suite at once, open
**[exolve-test-all.html](exolve-test-all.html)** (append `?autorun` to start
immediately). Each `test-*.html` page includes
[exolve-test-common.js](exolve-test-common.js) (a no-op unless `?autorun` is
present), runs in an isolated iframe with an in-memory `localStorage` (leaving
your saved puzzle states untouched), and reports results via `postMessage`.
It verifies there are no load/runtime errors and exercises core Exolve
functionality (navigation, typing, state save/restore, reveal/check/clear,
ninas, print layout and anno modes, plus feature-specific checks). When served
over HTTP, it also runs an `exolve.html sync` check verifying that
`exolve.html` matches `exolve-m.{js,css}`.

## Controls
The basic control is to click on a cell and enter a letter in it. If a cell
is a part of both an across clue and a down clue, then clicking on that cell
while it is the current cell (or pressing the Enter key) will toggle the
active direction (unless the shift key is also pressed with a click, in which
case no directon-toggling will happen, which is useful when navigating back
to the grid from some other clicked element).

The control buttons (*Clear this*, *Clear all!*, *Check this*, *Check all!*,
*Reveal this*, and *Reveal all!*) work as suggested by their names ("this"
refers to the currently selected light(s)). You can click on a clue to make
its cells active. If the setter has not provided all solutions, then only the
"Clear this/all" control buttons are shown, the "Check/Reveal" buttons do not
get shown.

The "Clear this" button at first only clears letters that do not cross other
fully filled lights, if there are any. If there are none (i.e., if all remaining
letters in the current light also cross other fully filled lights), only then
will these remaining letters get cleared.

A long click on either of "Check this" or "Reveal this" will toggle the text
"this" to "cell", and the checking/revealing will then only happen on the
current cell (as opposed to the whole light), for that particular activation
of the button. Caveat: this does not seem to work on phones and tablets (only
tested on Android devices though).

Setters can use [`exolve-option`](#exolve-option) `show-cell-level-buttons`
to additionally show an extra row of buttons containing these two cell-level
buttons: "Check cell" and "Reveal cell".

If the setter has provided annotations by [appending annotations at the end of
some clues](#annotations), then these annotations get shown when the solver
clicks "Reveal all!". Clue-specific annotations get revealed/hidden with
"Reveal/Clear this" buttons. In a puzzle in which solutions are not provided,
the "Reveal this" button will still get shown if there are any clues for which
annotations are present (these annotations may be full solutions or just notes,
possibly).

If the setter has provided the location of one or more ninas (through
[`exolve-nina`](#exolve-nina) sections), then an additional button control,
*Show ninas*, gets shown, for the solver to see where the ninas are. The button
can be clicked again to hide the nina locations. Ninas do not get shown on
clicking "Reveal all", unless one of these two options has been set as true:

- `no-nina-button`
- `show-ninas-on-reveal-all`

If the setter has asked additional questions in the puzzle (through
[`exolve-question`](#exolve-question) sections), then input fields for these get
shown too. "Reveal/Clear all" controls buttons also include revealing/clearing
answers to these questions apart from showing/hiding annos/explanations/ninas.

If the setter has set up a submit URL (with an [`exolve-submit`](#exolve-submit)
section—the URL can be set up using a Google Form, for instance), then there is
a *Submit* buttion.

When the solver enters a letter in a cell, the cursor automatically jumps to
the next cell for the currently active clue (the next cell can be from a
different clue, when there are linked clues).

If the solver changes a cell entry from a non-blank letter to a different
non-blank letter, then that changed letter is highlighted by showing in a
different colour for a short while. This animation's
[start/end colours (`overwritten-start` and `overwritten-end`)](#colour-schemes)
and the [duration (`highlight-overwritten-seconds`)](#exolve-option) can be
configured.

If the solver hits the delete key, it will erase the contents of the current
cell without advancing.

The solver can press Tab/Shift-Tab to navigate to the next/previous clue. The
solver can use the arrow keys to navigate to the next/previous light cells in
the direction of the arrow. If there is no light cell anywhere further in the
direction of the arrow, but there is a light cell immediately diagonally in
that direction to one side, then the cursor moves there (this is intuitively
helpful in tiled grids created using `exolve-shaped-cell`).

Within the current light, the Home and End keys jump to the start or end of
that run of cells.

The software tries to keep the current clue visible when scrolling, as long
as the cell with the cursor is visible.

"Clear/Check/Reveal all" buttons, the "Show ninas" button, and the "Submit"
button solicit additional confirmation from the solver.

Clicking on a clue in the clues table makes that clue active. If that clue
was not the previously active clue, then the keyboard focus goes to the
first letter of that clue, in the grid. If the clue was already active,
then the focus stays with the clue, letting you select and copy parts of
the clue/anno if needed.

You can click on the black background or on the puzzle title, setter, or
preamble (if present) to unhighlight the current clue (for screenshotting,
for example).

## Extended chessboard notation
In a few cases (such as when specifying colouring or ninas or locations of
some clue numbers in diagramless puzzles), you might need to specify the location
of a cell in the grid. You can do that in one of the following ways:
```
a3 (column "a": the 1st column from the left, and row 3 from the bottom)
f11 (column "f": the 6th column from the left, and row 11 from the bottom)
```
The letters (a-z) must be in lower case and must precede the row number, with
no intervening space.

This chessboard notation is insufficient if your grid has more than 26 columns.
You can directly specify the row and the column too, like this:
```
c1r3 (the 1st column from the left, and row 3 from the bottom)
r11c6 (the 6th column from the left, and row 11 from the bottom)
```

## Exolve format overview
The puzzle can contain the following "sections" between the `exolve-begin` line
and the `exolve-end` line:

* **`exolve-width`**
* **`exolve-height`**
* **`exolve-grid`**
* `exolve-title`
* `exolve-setter`
* `exolve-email`
* `exolve-id`
* `exolve-copyright`
* `exolve-credits`
* `exolve-preamble` / `exolve-prelude`
* `exolve-across`
* `exolve-down`
* `exolve-nodir`
* `exolve-reversals`
* `exolve-3d`
* `exolve-3d-across`
* `exolve-3d-away`
* `exolve-3d-down`
* `exolve-explanations`
* `exolve-nina`
* `exolve-colour` / `exolve-color`
* `exolve-no-rebus`
* `exolve-question`
* `exolve-submit`
* `exolve-option`
* `exolve-language`
* `exolve-relabel`
* `exolve-maker`
* `exolve-host`
* `exolve-force-hyphen-right`
* `exolve-force-hyphen-below`
* `exolve-force-bar-right`
* `exolve-force-bar-below`
* `exolve-cell-size`
* `exolve-grid-spacing`
* `exolve-grid-bounds`
* `exolve-cell-decorator`
* `exolve-postscript`
* `exolve-shaped-cell`

Each section has the section name (`exolve-something`), followed by a colon.
Other than the `exolve-preamble`/`exolve-prelude`, `exolve-grid`,
`exolve-across`, `exolve-down`, `exolve-nodir`,
`exolve-explanations`, and `exolve-postscript` sections, all other sections
occupy a single line (some can be repeated though). For such single-line
sections, the "value" of the section is the text following the colon on the
same line.

The bolded sections, namely, `exolve-width`, `exolve-height`, and
`exolve-grid` are required. The other sections are optional, but
`exolve-across`, `exolve-down`, (or `exolve-nodir`), `exolve-title`, `exolve-setter`
should probably be present in most puzzles.

Any line (or trailing part of a line) that begins with a "# " is treated
as a comment and is ignored. A "#" with an end-of-line after it is also treated
as a comment. Note that a "#" with a non-space character after or before it is
NOT treated as a comment. This is so because we may have things like "#1" or
"Phone#" in clues, or "#" in URLs, or HTML colour names such as #FF00FF in
`exolve-colour` sections, or we may have clues in which their grid-location is
indicated in the #xN notation—[see this section](#extended-chessboard-notation).
I did not use "//" as the comment marker as it is used in URLs.

Any text appearing before `exolve-begin` or after `exolve-end` is ingored.

## `exolve-width`, `exolve-height`
The width and height of the puzzle—i.e., how many cells across and how many
cells down is the crossword grid. Example:
```
  exolve-width: 15
  exolve-height: 15
```

## `exolve-grid`
The grid specification starts from the line *after* the `exolve-grid` line and
goes all the way to the next `exolve-something` section. There should be exactly
as many lines in this section as the height of the grid. On each line, the
cells in that row of the grid are specified.

There are two kinds of puzzles: with solutions provided and without solutions
provided. Here are simple examples of both:

Grid with solutions provided:
```
  exolve-grid:
    ACE
    R.R
    EAR
```
This is a 3x3 grid with one blocked cell in the center ("." is used to
indicate blocked cells). In this grid, 1 Across = ACE, 1 Down = ARE,
3 Down = ERR, and 3 Across = EAR. When solution letters are included like this,
the control buttons for checking/revealing answers get shown. 

In a grid with solutions provided, setters may use the letter '?' as a
placeholder in any light cell for which they have not yet decided what
letter to place.

Grid without solutions provided:
```
  exolve-grid:
    000
    0.0
    000
```
This is also a 3x3 grid, but no solutions have been provided (every light is
shown using the letter "0"). In such a grid, the control buttons for checking/
revealing answers do not get shown.

It is also possible to specify barred grids, instead of blocked ones. In fact,
it is possible to specify a a grid that uses both bars and blocks. Bars (and
some other special treatments) are specified using letters that follow the main
grid cell specifier, which we'll refer to as *decorators*. A bar to the right
of a cell is specified using the decorator |. A bar under a cell is
specified using the decorator \_. A cell that has both a bar after and a bar
under can use "|\_" or the shortcut for that, "+". Arbitrary many spaces are
allowed between grid cell specifications, and spaces can (*should!*) be used
to line up the cells in the presence of decorators. Here is an example 3x3
grid that uses both bars and blocked cells:
```
  exolve-grid:
    A M|B
    X . E
    E|A T
```

The decorator "@" can also be used to inscribe circles inside some cells, and
the decorator "\*" can be used to indicate that a cell is to be diagramless.
Here's the last example again, this time with circles around some cells, and
some cells being diagramless:
```
  exolve-grid:
    A  M|@B
    X* .  E*
    E| A  T
```
For more details, see the section on [diagramless cells](#diagramless-cells).

The decorator "!" can be used to mark a cell as pre-filled (its solution letter
must be provided). The solution letter will be pre-filled and will not be
editable. If all entries in a light are prefilled, and an anno is provided
for that clue, the anno will be shown automatically at start-up. Even if no anno
is given for a fully prefilled clue, the solution will be displayed at the
end of the clue (unless the no-auto-solution-in-anno option is set).

The decorator "\~" can be used to mark a cell that starts an across/down clue
as one in which normal clue numbering should be skipped. Such a cell gets
no clue number. The clue number that it *would* have got will instead be
used for the next cell that starts a clue. The light(s) that start at such
"skipped number" cells would have to be clued in some other way (for example,
with a clue that is specified or revealed separately). One way the clue can
be provided is with a [nodir clue or a non-numerically labelled
clue](#exolve-across-exolve-down-exolve-nodir), as described later.

As a convenient reference, here again is the complete list of decorators:
| Decorator | Meaning                            |
|-----------|------------------------------------|
| `\|`      | Has a bar after it, to the right.  |
| `_`       | Has a bar under it. at the bottom. |
| `+`       | Has bars both after and under.     |
| `@`       | Has an inscribed circle.           |
| `*`       | Is diagramless.                    |
| `!`       | Is prefilled.                      |
| `~`       | Skips normal numbering             |

Apart from these standard decorators, you can also create arbitrary SVG based
decorators (see [`exolve-cell-decorator`](#exolve-cell-decorator). A cell
can be decorated with the kth (k = 1, 2, ...) `exolve-cell-decorator`by suffixing
its entry in the grid with `{k}` (or comma-separated lists of numbers, like
`{k1,k2,...}`).

If you use a language/Script that uses compound letters made up of multiple
Unicode characters (for example, Devanagari—see the
[`exolve-language`](#exolve-language) section), or if you have
[rebus cells](#rebus-cells), then your _must_ separate grid
letters (when specifying a grid with solutions) with a space (unless they are
already separated by a decorator). For example, this will *not* work:
```
  exolve-grid:
     सेहत
```
This will work:
```
  exolve-grid:
     से ह त
```

You can also create grids with arbitary geometries of cells (such as hexagonal
cells), using [`exolve-shaped-cell`](#exolve-shaped-cell), described later.

### Digits and special characters

Normally, only the letters of the alphabet (A-Z, or script-specific) can be
used in solution letters. However using [`exolve-option`](#exolve-option)
`allow-digits` or `allow-chars:<chars>`, you may allow some non-alphabetic
characters. If any of these characters is also a decorator or has a special
meaning in grid specifications (i.e., is one of `|_+@!~*.?{[`), then it should
be prefixed with `&` in the grid specifications. If `&` itself needs to be used
in the grid, then it too should be prefixed with an `&`. For example:
```
  exolve-option: allow-chars:@.&
  exolve-grid:
    A &@ B &. C O M
    && . . .  . . .
```    

Even though `0` has a special meaning in grid specifications, you do not
have to escape `0` using an `&` prefix if `0` has been allowed in the grid via
`allow-digits` or `allow-chars`. A technical caveat (for the sake of
completeness) is that you cannot create a degenerate grid that has all entries
made up entirely of `0s`.

### Rebus cells

If you want the crossword solution to include some cells that have multiple
letters (aka "rebus cells"), then you have to use `exolve-option: rebus-cells`
(and you *have* to separate grid solution entries with spaces as mentioned
earlier).

For example:
```
  exolve-width: 3
  exolve-height: 3
  exolve-option: rebus-cells
  exolve-grid:
    RAN G E
     DO . A
      M E T
```

If there are rebus cells, then you can enter multiple letters into any
cell after double-clicking on it, or by pressing down the Shift key while
entering a letter. If a cell already has previously entered multiple letters,
then when you come to it again (by clicking on it or auto-advancing from
an adjacent cell), you will be able to enter multiple letters into it (without
having to use the Shift key or double-click).

When multiple letters are entered into a cell, the font size of cell text is
adjusted to try to fit all the letters. If you have some long rebus entries
that do not fit the default cell size then you should use bigger cells, using
[`exolve-cell-size`](#exolve-cell-size).

If there are rebus cells, then the across-direction indicator arrow in the
current cell is placed below the text intsead of to the right of it, to leave
more space for the text.

When there are rebus cells, sometimes you want to exclude some cells/lights
from allowing multiple-letter entries (i.e., you only want certain cells to
have rebus entries). You can do that by adding a section called
`exolve-no-rebus`. Just like `exolve-nina` and `exolve-color`, this section
accepts any combination of lights and cells
(using the [extended chessboard notation](#extended-chessboard-notation))
in its listing of where multiple-letter entries should be disallowed. For
example,

```
  exolve-option: rebus-cells
  exolve-no-rebus: 6A 6D d5 c3r4
```

This would disallow multiple-letter entry into all the cells involved in the
lights `6A`, `6D` as well as the cells `d5` and `c3r4`. Note that in a 3-d
crossword you can specify lights using names such as `6aw` etc.
(see the [`exolve-3d`](#exolve-3d) section).

You cannot have rebus cells in crosswords that use languages with
max-char-codes greater than one and in crosswords with diagramless cells (this
allows us to keep the code simpler).

### Alternative letters

Sometimes you would want to permit alternative spellings of some words. You
can do that by using one or more `exolve-alternatives` sections. Each such
single-line section has one or more space-separated entries that specify
alternative letters for specific cells (identified using the
[extended chessboard notation](#extended-chessboard-notation)). Example:
```
  exolve-width: 7
  exolve-height: 3
  exolve-grid:
    OXIDISE
    U.....V
    REALISE
  exolve-alternatives: r1c6:Z
  exolve-alternatives: r3c6:Z
```

Both S and Z will be allowed by "Check this" and "Check all!", in
OXIDISE/OXIDIZE (1a) and REALISE/REALIZE (3a). Similarly, "Reveal this" and
"Reveal all!" will not change any letter that the solver might have entered in
a cell, if it's listed as an alternative for that cell.

If an exolve-alternatives section has more than one cell, then it is treated
as an all-or-nothing group. For example, we can add this line to the above:
```
  exolve-alternatives: r2c1:A r2c7:Y
```
Here, there is an alternative solution to the puzzle in which 1d is OAR _and_
2d is EYE. This can be used to craft puzzles that might have
two (or more!) distinct solutions, such as this
[famous example](https://viresh-ratnakar.github.io/test-farrell-quantum.html)
by Jeremiah Farrell.

We disallow specifying the same cell in more than one `exolve-alternatives`
section. The reason is to avoid the possibility of puzzles where the solver
may reach a dead-end conflict in choices from two groups. Dealing with such
conflicts would have required adding code complexity as well as user interface
complexity.

The above way of specifying alternatives, with the non-duplicated-cell
constraint just described, means that you cannot specify more than one
alternative for a cell. We think that's reasonable, but if someone comes
up with an interesting puzzle in which more than one alternative is warranted
for some cell, please let us know and we can consider supporting that scenario.

Revealed in-clue solutions will include all possible solutions for a clue.
The solutions where some `exolve-alternatives` groups are used will be
shown with a superscript that is a comma-separated list of all group numbers
used in crafting that alternative. For example, 1a will show "OXIDISE,
OXIDIZE<sup>2</sup>", and 3a will show "REALISE, REALIZE<sup>1</sup>". The
revealed in-clue solutions also show the following help-text when hovered
over:

> This is an alternative solution to the clue. Clicking on it
> will set any currently visible letters in it to this variant. If
> the setter has created an alternative solution group with more than one
> cell (group numbers are shown in superscripts of solution variants)
> then clicking will set all revealed visible letters in the group to
> reflect this variant.

As described in the above help-text, clicking on any variant will set
all currently visible revealed cells to the values implied by the
alternatives groups used in that variant.

We disallow using `exolve-alternatives` when there ar diagramless cells or
when any cell does not have a solution. We disallow more than 3 distinct groups
of alternatives within any single clue (as it's an unlikely scenario and the
listing of all possible solutions would be too long).

### Diagramless cells
Exolve supports diagramless puzzles, where the blocked cells are not
identified and the solver has to figure out their locations. In fact, exolve
supports *partially* diagramless puzzless, where only some cells or some
partial areas of the grid do not show where the blocked cells are. As noted
earlier, you specify that a cell is diagramless by using the `*` character
in its specification in the `exolve-grid` section.

While a puzzle with diagramless cells, the solver can press the space bar in
a diagramless cell to posit that it is a blocked cell. In that case, a
`darkred` (customizable via `exolve-option: colour-dgmless-divider:...`)
cell will be added to the cell, with a white margin iaround it. It can be
deleted by pressing the space bar again. When a user enters or clears a blocked
cell in a diagramless cell, the appropriate action will also be taken in the
cell that is the symmetric counterpart of the current cell, unless the
`diagramless-asymmetric` option has been specified.

Normally, a diagramless cell only allows adding/clearing a letter or a block.
One can also create a diagramless puzzle where diagramless cells can allow
users to add/remove *bars*. To enable this, `exolve-option: diagramless-bars` 
must be specified. When this option is specified, the user can also toggle
bars in diagramless cells: a bar to the right can be toggled with the `|`
key, and a bar to the bottom can be toggled with the `_` key.

#### Some details about diagramless cells
Note that "diagramlessness" only hides from the solver whether a cell is
in a light or is a blocked cell—if the setter has used any bars, they do get
displayed to the solver, even in diagramless cells. This is the behaviour
without the `diagramless-bars` option. When that option is set, then the
placement of the diagramless specifier `*` determines whether a bar is
always shown or is left to the user to figure out. In the example below,
the bar to the right of the top-left cell, along with its symmetric counterpart
in the last row, are shown to the user, as they are indicated *after* the
diagramless decorator, `*`. The bars to the bottom (in two cells) are located
*before* the `*` decorator, so they are not shown (the user can place them using
the underscore key, once they've deciphered their existence).
```
  exolve-option: diagramless-bars
  exolve-grid:
    0*| 0_* 0*
    0*  0_* 0*
    0*  0*| 0*
```

If a puzzle with diagramless cells has specified all solutions, then
check/reveal controls get displayed. For example, revealing a blocked
diagramless cell will show a darkred cell in that cell. With the
`diagramless-bars` option, any revealed bars will be shown
coloured in `darkred` (can be customized using `colour-dgmless-divider`).

If the setter wants to *not* provide solutions for a puzzle that has some
diagramless cells, then the blocked cell marker (".") should not be used
in the blocked cells that are also diagramless (otherwise the solver can peak
into the HTML source and see where the blocked cells are). Each diagramless
cell in such a puzzle should be specified with a "0" followed by the
diagramless decorator, i.e., as "0\*".

If any clue numbers are to be shown in the grid in a puzzle that has diagramless
cells or jugsaw-puzzle clues, then you should indicate each such clue's starting
cell, as described in the [`Listing clue cells`](#listing-clue-cells) section.

## `exolve-title`, `exolve-setter`
The title of the puzzle and the name/pseudonym of the crossword setter. Example:
```
  exolve-title: My Lovely Crossword
  exolve-setter: Narsi Sus
```
The title and setter fields are rendered at the very top, on two separate lines,
except on a [mobile phone](#phone-display), where they are shown on the same
line.

## `exolve-email`
Optional email address (or comma-separated addresses) where solvers can contact
the crossword creator(s). From the "Notes" panel, you can send your notes to
this email address.

## `exolve-id`
Optionally provide a unique id for this crossword puzzle. This id is used as
the key for saving/restoring state and also to distinguish between multiple
puzzles on a single page. You can create an unsolved version of a puzzle (to
run a contest, for example) and, later, a version of the same puzzle that has
the solutions, giving them both the same `exolve-id`. Then, when solvers visit
the version with solutions, they can see their own entries and see which
mistakes they made, if any. Example:
```
  exolve-id: tiny-42
```

If you do not provide an id, the software will create one from a signature of
the grid and the clues. This will ensure that if you load the same crossword
without making any changes to the clues or the grid, then you will recover
the state, even without an explicit id.

## `exolve-copyright`
If your provide this, it will be displayed with the copyright symbol, under
the rendered puzzle grid. Example:
```
  exolve-copyright: 2019 Viresh Ratnakar
```

## `exolve-credits`
If your provide this, it will be displayed under the copyright. You can provide
multiple instance of this.
Example:
```
  exolve-credits: Test solver: Zaphod Beeblebrox
  exolve-credits: Custom code: H. A. C. Ker
```

## `exolve-preamble`, `exolve-prelude`
Crossword puzzles often come with a preamble that contains special instructions
and/or hints. The preamble text occupies multiple lines—starting from the
line *after* the `exolve-preamble` (or `exolve-prelude`) line, and going all the
way down to the line preceding the next `exolve-something` section. The preamble
may include HTML tags. Example:
```
  exolve-preamble:
    Words should be entered in the grid <i>after</i> deleting one letter. The
    letters thus deleted, in clue order, form the name of a famous farm
    animal.
```
The preamble is rendered just above the grid in the rendered puzzle, except on
a [mobile phone](#phone-display), where it is shown below the grid but above
the clues lists.

## `exolve-across`, `exolve-down`, `exolve-nodir`
The `exolve-across` and `exolve-down` sections should be used to specify the
across and down clues, respectively (`exolve-nodir` is for the special/rare case
of clues that do not have a specified direction; we will describe it at the end
of this section). There should be one clue per line, and there should not be any
blank lines. The clues should start with the clue number, and end with the
enum (the enum is not strictly required). Example:
```
  exolve-across:
    1 Untouchable service (3)
    3 Listener (3)
  exolve-down:
    1 Happen to be (3)
    2 Make a mistake (3)
```

If the enum indicates multiple words (for example, *(4,3)* or *(6 7)*), or if
the enum indicates hyphenated words (for example, *(4-2)*), then the word
boundary or the hyphen gets displayed in the grid, to help solvers. The
software uses the following criteria to decide what constitutes the enum part
of a clue: a pair of opening and closing parentheses, containing only numbers,
hyphens, commas, apostrophes, spaces, and periods, starting with a number. The
software also treats a pair of parentheses containing the text "words" or
"letters" (or any subword beginning with "w" or "l", such as "wrds" or "l" or
"ltrs") or containing "?" with anything before it, as an enum (to allow the
setter to specify the enum as "(two words)" or "(?)" or "(7, 2w)", for example).
Within these special cases, in the corner cases of "(7, 2words)" and
"(6 letters)", the parsing interprets 7 and 6 respectively to be the length of
the entry, and will check it against the length of the light as with a normal
enum. Some prefixes of "abbreviation" and "acronym" are also treated as enums,
within parentheses.

In the rare case that there are multiple candidate enum parts in a clue, the
last one is used. However, this can be overridden by explicitly using "[]"
to mark the end of the clue (see [`Annotations`](#annotations) below).

In a 3-D crossword, instead of `exolve-across` and `exolve-down` you should use
`exolve-3d-across` and `exolve-3d-away` sections, respectively, with an
`exolve-3d-down` section providing the clues for the vertical lights through
the layers. You can find the details in the [`exolve-3d`](#exolve-3d) section.

### Suppressing enums or separators

If the enum is immediately followed by a `*`, then it is not displayed to the
user. Examples:
```
  1 Satellite (4)* MOON
  2 Star (?)*
```

There might be puzzles where, even though the enum indicates multiple or
hyphenated words, you do _not_ want a word-separator bar or a hyphen to be
drawn in the grid. An example would be a grid where the special instructions
ask for a letter to be removed before entering a solution into the grid. You
can achieve this effect using the following bit of trickery:
```
  1 Clue with enum that implies hyphens and dashes, but they are suppressed
    using trickery (<span>3,2-2,5-3</span>) (15)* Anno here...
```
Note that the enum numbers are wrapped in a &lt;span&gt; tag, which tricks
Exolve into not parsing them. The length of the entry is specified after that,
using the enum spec (15)\* that does not get displayed (but serves as a way
to let Exolve know that what follows is the anno).

### Missing clues and mismatched enums

If there is a missing clue, or if the provided enum for a clue does not
match the number of cells in the clue as per the grid (including any linked
children clues), then a warning message gets shown. If the anomaly is
deliberate rather than an oversight, the warning generation can be suppressed
using `exolve-option: ignore-unclued` and/or
`exolve-option: ignore-enum-mismatch`. Checking for missing clues is not
done if there are any nodir clues, and checking for mismatched enums is
not done if there are any diagramless cells.

### Hints

You can include hints in clues (in some clues or in all clues). This is done
by providing a sequence of lines immediately under the clue, each one carrying
the prefix, `Hint:` (case-insensitive). Each hint can include HTML formatting.
Example:
```
  exolve-across:
  1 Some clue without a hint (9)
  5 A clue with two hints (5)
    Hint: The <i>first</i> hint!
    Hint: The second hint is noticeably longer.
  6 A clue with one snarky hint (6)
    Hint: Try using your brain for a change?
```

Note that these hints are completely independent of the post-reveal annotation
desribed below (if present). When hints are available for the current clue, and
not all hints have yet been shown, a lightbulb icon is shown at the end of the
clue (above the grid only, not in the clues table). Clicking on this icon will
reveal the next hint. Clicking on any hint will hide all the hints once again.

Exolve does not save state about how many hints were shown for various clues, so
if you reload the puzzle then all hints restart in the not-shown state.

### Annotations
In a grid with solutions provided, the setter may include annotations for
explaining how a clue works or for providing hints. Any text located after the
enum in a clue is treated as annotation. The annotation is displayed when the
solver clicks on the "Reveal all" button or on the "Reveal this" button when
that clue is the current clue. Example:

```
  exolve-across:
    28 Replace bottles containing questionable medicine (7) Hidden answer {... containing}: (-re)PLACE BO(-ttles).
```

The annotation part typically includes all wordplay types used, along with
the indicator words and an illustration of the actual wordplay. While there's
no standard format for this, some conventions are often used, such as `*` for
indicating an anagram. One convention that I use is to wrap the indicator words
within curly braces. This convention is used in creating concise versions of
annos for printing (see
[`Printing concise annotations`](#printing-concise-annotations)), which
exclude indicator words. Of course, you can wrap any other kinds of details
of your choice within curly braces, and these will be omitted from concise
versions for printing.

If a clue does not provide its anno, the software still creates a minimal anno
consisting of just the solution text (that it infers from the grid and the
enum). Even if the anno is provided, the software prefixes it with the inferred
solution text. This might have meant that if in an older grid the solution
was explicitly included in the anno, it would have got duplicated. So, the code
does check to see if the solution string (punctuation/markup notwithstanding)
is present at the head of the anno, and avoids duplicating it if so. If the
setter wants to present the solution in some other way, they can suppress the
automatic addition of the solution to the anno by adding this line to the puzzle
specs:
```
    exolve-option: no-auto-solution-in-anno
```
This option only suprresses the solution getting added to the anno appearing
after the clue. The solution does still get added to the [placeholder blank
slot of an orphan clue](#jigsaw-puzzle-clues), upon "Reveal this," even with
this option.

If the leading part of the anno needs to be something in square brackets, such
as `... (6) [t]WITTER ...`, then setters should include the solution before
that (even if it can be inferred from the grid), to avoid misinterpreting the
leading part as the solution, like `... (6) [WITTER] [t]WITTER ...` Or, they
can use an empty pair of square brackets to mark the end of the clue, like
`... (6) [] [t]WITTER ...` The special `[]` clue-end marker string is also
useful if there is any ambiguity about where the clue ends (perhaps because of
multiple enum-like substrings) that cannot be resolved by providing the
solution in square brackets.

In addition, for US-style grids with no enums, if an annotation needs to be
specified, it can be done by ending the clue part with `[]` and then
appending the annotation.

Here are some more complex examples of enum/annotation parsing.
```
  1 This (13) clue ends (word) here! (4)
  2 This (13) clue also ends (1 word) here! (4) Some annotation follows.
  3 This (13) clue also ends (2 letters) here! (8) [SOLUTION] Some annotation follows.
  4 This (13) clue also ends (words) here! (8) [] [t]WITTER The anno has (3) enum-like parts.
  5 This is an enum-less and anno-less clue that ends here!
  6 This is also an enum-less and anno-less clue that also ends here! (?)*
  7 This is also an enum-less but with-anno clue that also ends here! (?)* [] [t]WITTER Here is the anno.
  8 This clue, even though its anno contains an enum-like substring, ends here! (4) The (word) and (4 letters) enum-like parts here are not numeric.
  9 This clue (13) does not end now (4) as [square brackets do not follow immediately]; it ends here! (4)
 10 US-style enum-less clue with no anno
 11 US-style enum-less clue, also with no anno []
 12 US-style enum-less clue, with anno [] Here's the explanation, friends!
 12 US-style enum-less clue, with in-clue solution [] [ANSWER]
```

#### In-clue annotations
You can also decorate sub-phrases in the clue with underlines, different styles,
colours, backgrounds, etc., by enclosing specific substrings with the special
markers, `~{` and `}~`, like this:
```
    28 Replace bottles containing ~{questionable medicine}~ (7) Hidden answer {... containing}: (-re)PLACE BO(-ttles).
```
The default styling for such "in-clue annotations" is to underline the
text with a "darkgreen" underline. This styling will get revealed when the
solver clicks on "Reveal this" or "Reveal all" (and will get cleared with
"Clear this/all").

You can apply different in-clue annotation styles (instead of underlining),
by providing an HTML element class name, like this:
<!-- {% raw %} -->
```
    28 ~{{xlv-blue}Replace}~ bottles ~{{my-style}containing}~ ~{questionable medicine}~ (7) Hidden answer {... containing}: (-re)PLACE BO(-ttles).
```
<!-- {% endraw %} -->
Here, "xlv-blue" is a class name that Exolve has set up in its CSS (some others
are "xlv-red", "xlv-yellow-bg", and "xlv-pink-bg"). But you can use your own
class names too (such as "my-style" above) and specify their stylings with your
own custom CSS rules.

#### In-clue images
If you'd like to include pictures in your clues, just including them with
`<img ..>` HTML tags is an option, but the appearance can be jarring because
of unevenly spaced clue lines. A nice approach for this is to use
[hoverpic-slim](https://github.com/ballantynedewolf/hoverpic-slim), a
cross-platform solution that shows pictures upon hovering over text
wrapped in spans with class `hoverpic`. The necessary css and js files for
this are also served from my serving sites (`viresh-ratnakar.github.io` as well
as `viresh-ratnakar.codeberg.page`), and the example below shows how to use
them.

```
<link rel="stylesheet" type="text/css" href="https://viresh-ratnakar.github.io/hoverpic-slim.css"/>
<script src="https://viresh-ratnakar.github.io/hoverpic-slim.js"></script>
...
    2. This clue has
       <span class="hoverpic" data-hoverpic="foo.png">a foo image</span> available
       for your perusal through hovering! (7)
```

#### Concise annotation in printing
When printing a fully revealed clue, you can control how the verbosity of the
printed annotation. See [`Printing concise annotations`](#printing-concise-annotations).

#### Concise versions of long clues
If a crossword has some really long clues, then you can choose to provide
concise versions of these clues using a `Concise: ...` line immediately
following the clue (similar to the optional `Hint: ...` lines). The concise
version of the clue will be displayed in the clues list. When a clue is
clicked on and made the current clue, its full version will be displayed,
both above the grid and in the clues list. The full version will also be
always shown in printed clue lists. When the concise version is shown,
it is also coloured slightly differently (in `darkred`, but you can tweak
that with `exolve-option: colour-concise-clue:...`). Example:

```
    13 A really long clue that rambles on and on and on and on and on and on
       and on and on and on and on and on and on and on and on, but miraculously
       leads to a three-letter answer (3)
       Concise: A really long clue &hellip; (3)
```

Note that if you want to show the enum in the concise version, you have to
include it at the end of the `Concise: ...` line, as shown in the example above.

The concise version shown in the clues list will have a hover-text that
says:
```
The clue text has been trimmed here for brevity. You can see the full clue
by clicking on it.
```
This hover-text can be changed using `exolve-relabel` (for `concise-clue.hover`).

### Linked lights and clues
If a linked clue includes other "children clues," this can be indicated by
appending a comma-separated (other separators that are allowed: "&amp;", "/",
the word "and") list of children clue numbers to the parent clue number. Example:
```
  exolve-across:
    1, 5, 2d In spite of adverse circumstances (7,3,4)
    5 See 1 Across
    ...
  exolve-down:
    2 See 1 Across
    3 & 7 See neck (4,3)
    7 See 3 Down
```
As shown in the above examples, if a child clue (2d in the first example) has a
different direction from the parent, the direction can be specified with a
one-letter suffix ("a" or "d" or "b" or "u"), or, in 3-D crosswords, with
a two-letter suffix ("ac" or "aw" or "dn" or "ba" or "to" or "up").

Linking lights can create two corner cases that are noteworthy. (1) When a
light ends on the same cell where the next linked light starts, then that
cell is *not* counted twice. So, in a 3x3 grid with 3-letter lights 1a and 2d
linked, where 2d starts on the same cell as where 1a ends (cell r3c3), the total
length of the linked lights would be 5 not 6. (2) If you link a sequence of
lights (including some reversed lights) such that the last cell of the linked
group is exactly its starting cell, then that cell is also not counted twice.
Further, the interface lets you type letters in a loop along the sequence (as
that seems to be the fun thing to do for this corner case). For backspacing
(when erasing) cells in such a snake-swallowing-its-own-head loopy linked
group, the interface stops the backspacing at the first cell.

If you *do* want shared cells in a linked clue (either from sequential overlap
or from looping back to the starting cell) to be counted twice in the combined
enumeration and solution, append a `+` immediately after the enum (e.g.,
`5, 1d Little monarchs (5,5)+`). The `+` is not displayed to the solver (and
can be combined with `*` if you also want to hide the enum).

The child clue itself should *not* have an enum specified (if it does, Exolve
will assume that the other direction is intended, as long as no direction
qualifier was listed next to the child's number).

### Filled clues
While solving, when a light is fully filled in, its clue number changes
colour (to a light shade of blue, making the unsolved clue numbers stand out).
There are some minor exceptions when this does not happen (diagramless cells
or other reasons that don't let us determine when a clue's light is fully
filled). For such clues, the solver can click on the clue number to set (or
unset) its "has-been-solved" state manually.

### Filler lines between clues
Any line in a clues section (i.e., in
`exolve-across`/`exolve-down`/`exolve-nodir`) that cannot be parsed as a clue or
hint is treated as a filler line. It is simply displayed in that position in the
list of clues. It is an error to place a filler line after the last clue in a
clues section. Filler lines can be used to demarcate sections within clues, if
needed. Example:
```
  exolve-across:
    1 Communication device (5)
    7 Greeting (5)
    <i>The following entries all begin with B.</i>
    9 Unreachable sound in 1 (4,4)
    15 Zaphod (10)
```

### Splitting long clue lists
Any line in a clues section that starts with --- initiates the rendering of
a new table of clues. If any text follows --- then it gets shown as the
heading of the new table.

### Order of rendered clue lists
The order in which the exolve-across, exolve-down, and exolve-nodir sections
appear in the puzzle specs is the order in which they will be displayed.
Additionally, direction-toggling will also follow the same sequence. Thus,
if you list nodir clues before across and down clues, and the solver clicks
on a cell that does not have a light in the currently active direction (say
Across), but does have both a nodir light and an across light going through
it, the nodir light will become active (as nodir clues are listed before across
clues in the specs).

### Listing clue cells
In a grid that has diagramless cells or jigsaw-puzzle clues, if the setter wants
to display some clue numbers in cells, they can do so by prepending the clue (in
the `exolve-across` or `exolve-down` or `exolve-nodir` section) with
"#&lt;L&gt;", where &lt;L&gt; is the location of the first cell for that clue,
in the [extended chessboard notation](#extended-chessboard-notation).
Examples:
```
  exolve-across:
    #a9 15 Imprison and tie perhaps
    #c17r42 31 Greeting
```
Here, the clue number 15 will get displayed in the cell that is in the first
column and the 9th row from the bottom, and 31 will get displayed in the 17th
column and 31st row.

If it's an across or down clue that provides the enum, and if that enum agrees
with the length of the light starting at that cell and in the same direction,
then all cells belonging to the light are assigned to that clue.

You can also list all cells explcitly in the same manner, which is a feature
typicall needed for `nodir` clues (descried a couple of subsections below).

### Non-numeric clue labels
If you want to use non-numeric clue labels (such as A, B, C, etc.), you can
do that by enclosing the non-numeric clue label in square brackets, like this:
Example:
```
  exolve-across:
    2 Imprison and tie perhaps (6)
    [F] Enjoyable (3)
    5 Hitchhiker's accessory (5)
    #a12 [G], 4, [H] Fitting reply (3,3,3)
    ...
```
For non-numeric clue labels, the software does not know which cell the clue
begins in, unless it is specified explicitly by the setter using a "#xN"
prefix as described above and shown in the fourth clue example above.

### Trailing period in clue labels
A trailing period after a clue number or label is considered to be just a
punctuation mark and is ignored. The first five periods in the following
example get ignored. If you have consecutive periods, they do not get ignored
(as you're presumably using an ellipsis).
```
    2. Clue (4)
    3.Ignorance is _____ (5)
    4 . Time for every one to end, finally (6)
    [Q.]. Hop... (4)
    [R] ... aboard! (6)
```

### Some details about clue numbers
Across and down clue numbers within the grid are automatically inferred from
the grid, except in two cases. The first is when there are diagramless cells.
The second is in jigsaw-style puzzles, where the setter opts to deliberately
not provide associations between grid cells and clues, by using non-numeric
clue labels without providing their grid locations.

Clue numbering can be affected by the following additional factors covered in
other sections:
- The "skip numbering" decorator ('~') covered above in the
  [`exolve-grid`](#exolve-grid) section.
- [`exolve-reversals`](#exolve-reversals)
- [`exolve-3d`](#exolve-3d)

### Clues without a specified direction
If you want to create a section of clues without a specified across/down
direction, you can use an `exolve-nodir` section, which has the same structure
as `exolve-across` and `exolve-down`, but the direction of each clue in this
section is considered unspecified. Setters would probably want to use this
section with non-numeric clue labels. Example:
```
  exolve-nodir:
    [P] Direct (5)
    [Q] Server spilling one's drink (5)
    ...
```
The clue label in [] can be numeric too, (like [42]), and the starting cell can
also be specified using a "#&lt;L&gt;" prefix (with &lt;L&gt; being a cell
location in the [extended chessboard notation](#extended-chessboard-notation))
as described above.

If the setter is using  nun-numeric clue labels or clues without a specified
direction, then they should probably also use the option "hide-inferred-numbers"
in an [`exolve-option`](#exolve-option) section. Alternatively, they can use
the "\~" decorator in the grid to skip numbering the cells using normal
numbering.

You can provide a heading for nodir section by placing it after
`exolve-nodir:`, like this:
```
  exolve-nodir: Alphabetic clues
    [P] Direct (5)
    [Q] Server spilling one's drink (5)
    ...
```

### Nodir clues with cells explicitly specified
In a nodir clue, you can specify not just the starting cell, but _all the cells_
using the chessboard notation. If you do that, then clicking on a cell in that
clue will highlight and allow entry in all the cells for that clue (cells in
a nodir clue can be scattered arbitrarily in the grid). Example:
```
  exolve-nodir:
    #c3 #c5 #c8 #f6 [A] One hundred years lived in prison (4)
```
Note that this technique can be used to create multidimensional (like 4-D!)
puzzles: use a nodir section for specifiying lights along all the extra
dimensions, explicitly specifying their cells. For 3-D crosswords, Exolve
provides better and more complete support, including a nice 3-D appearance
(see the [`exolve-3d`](#exolve-3d) section).

### Skipped-number cells and clues with cells specified
If an across/down clue's start cell has the decorator "\~", its normal numbering
gets skipped. If there is another clue that is either an across/down clue
with a non-numeric label and with its start cell specified, or is a nodir
clue with all its cells specified, and all the cells of the two clues are the
same, then the clues get merged. The label specified for the second clue
gets shown in the skipped-number cell. For example:
```
  exolve-grid:
    0~0 0
    0 . 0
    0~0 0
  exolve-across:
    #a1 [B] Bottom row (3)
  exolve-down:
    1 Third column (3)
  exolve-nodir:
    #a3 #b3 #c3 [Q] Top row [3]
``` 
Here, the top-left and bottom-left cells are skipped-number cells. The [B]
across clue gets merged with the bottom row light, and the [Q] nodir clue
gets merged with the top row light. The light in the first column is unclued.

### Jigsaw puzzle clues
If there is any nodir clue without cells explicitly specified, or an
across/down clue with a non-numeric label whose start/cells are not specified,
then the clue is shown with a text entry area next to it. Solvers can record
their solutions here, until they figure out where in the grid those letters
should be entered. Solvers can transfer recorded letters from these placeholder
areas by simply clicking the circular "copy-placeholder" button (that looks
like (⇲)) next to the placeholder area, whenever they have some cells
highlighted for entry in the grid. This button is not shown in puzzles with
diagramless cells, as cells highlighted in the grid in such puzzles can
generally span multiple lights.

You can force a placeholder blank to appear after any clue (not just "orphan"
ones that qualify using the criteria listed above). See the next sub-section.

The placeholder entries do NOT get cleared with 'Clear this/all' (they can
simply by erased directly by clicking on them and deleting though). For clearing
all placeholder entries forcibly, click on the 'Clear all' button when there are
no entries in the grid (eg, by clicking on it a _second_ time). This option is
only there in puzzles that have such placeholder entries, and in such puzzles, a
tooltip is shown over the 'Clear all' button to let the user know.

The same placeholder text and the copy-placeholder button (⇲) are also shown
in the clue above the grid, for an "orphan" clue, when the solver clicks in
the grid in a cell that has no known clue association.
The copy-placeholder buttons can be disabled (i.e., not shown at all) by
specifying `exolve-option: hide-copy-placeholder-buttons`. This is useful if
you find the buttons distracting in appearance, or if copying from the
placeholder is not very useful for some other reason (for eg., lights are split
into parts).

Within such jigsaw-puzzle clues, in grids with solutions provided, it is
possible to indicate which cells in the grid belong to the clue, for use in
"Reveal this" and "Check this." This is done by listing in square brackets
a space-separated sequence of clue indices and/or cell locations. Clue indices
can be like 12a or 12A or 13d or 13D (must include direction, just like the way
these are specified in `exolve-nina` and `exolve-colour`). If any clue indices
are used in the specified sequence, then those clues themselves must have some
of their cell locations known. This listing should be present right after the
enum part, if at all.  Examples:
```
  exolve-nodir:
    [A] Some clue (5) [1a]
    [B] One hundred years lived in prison (4) [2d]
    [C] Some other clue ... (?) [3d 4a c4 c5 r5c3] [SOLUTION HERE] Anno...
```
In the last clue above, there is no enum provided. Even though the software
knows all the cells of this clue, it does not know if there are multiple
words or hyphens. The solution in such cases can be provided in square brackets
at the beginning of the annotation.

The inferred or provided solution for an orphan clue gets revealed in its
placeholder blank upon "Reveal this" and "Reveal all."

A subtle point is that in a puzzle with diagramless cells, it's possible
for a clue to have specified some of its cells (the first few), but not all.
Its cells can be revealed by naming itself, and listing the additional cells.
For example:
```
    #a5 15 Imprison and tie perhaps (one word) [15a e9 f9] DETAIN.
```

Note also that when cells for an orphan clue are provided as above,
"Reveal all" does *not* reveal orphan-clue-to-grid-light associations. But
(even after clicking on "Reveal all") solvers can go through orphan clues,
clicking "Reveal this" for each, to see the locations.

### Adding "extraction slots" before clues

A common ruse in cryptics is to make each clue somehow yield an extra letter 
and to make a meta out of those letters. Exolve allows you to add a column
of "extraction slots" before each clue. Solvers can record letters/numbers
in these slots (and these are saved in the state too). You can do this
by specifying `exolve-option: add-extraction-slots`. By default, if you
specify this option, then a *one*-letter slot is added. But you can specify
the number of letters in the slot with an optional parameter (e.g.,
`exolve-option: add-extraction-slots:3`). 

### Forcing the display of "placeholder blanks"

Placeholder blanks normally get displayed only in front of "orphan" clues whose
light locations are not provided to the solver. However, you can force a
placeholder blank next to any clue by following it with one or more underscores.
If you're providing annotations, place the undescrores before the annotations.

This can be useful to solvers when, for example, the puzzle instructions call
for some modification (such as letter omissions) to solutions before they can
be entered into the grid.

Examples:
```
  exolve-across:
    5 This clue will get placeholder blanks (4) _
    6 Here we're specifying that there should be 7 blanks, regardless of enum (4) _______
    7 The underscores can have intervening spaces and can be followed by annos (8) _ _ _ Some anno.
```

If you place just one underscore, then the actual displayed size of the blank
will be determined using the enum. If you place more than one underscore, then
the displayed size of the blank will equal the number of underscores that you
have provided. You can have spaces between these underscores just to help you
count them more easily.

The placeholder blank, when empty, will show (as the light gray "placeholder"
text that indicates a hint for what the solver needs to enter) the text pattern
implied by the enum, such as "??? ??-??" for (3, 3-3). You can override this
placeholder text by specifying what should get displayed within square brackets,
right after the last underscore. For example:
```
  exolve-down:
    3 This will have 8 placeholder blanks showing "??? ??" instead of
      "????" (4) _ _ _ _ _ _ _ _ [??? ??] Some anno.
    3 For this piece of cake, we customize the placeholder text shown
      in the placeholder blank to be "EAT ME" instead of "??? ??" (3,2) _[EAT ME]
```

The length of a placeholder blank (the number of letters that it can hold) will
be the maximum of the number of underscores and the length of the gray placeholder
text (from the enum or from the overridden text).

Just like the placeholder blanks that appear in orphan clues, these forced
placeholder blanks will also be accompanied by "copy-placeholder buttons"
(that look like (⇲)), unless disabled by specifying
`exolve-option: hide-copy-placeholder-buttons`.

### Some clue numbering nuances
If you have a non-numeric clue label (say, P) for an across (down) clue, and
you have provided the location of its first cell, _and_ that location is
actually an across (down) light for which a clue has _not_ been provided, then
the software assumes that you wish to use the provided label, P, as the label
for that across (down) light.

You can use this feature to create a grid that has all non-numeric labels.
Example:
```
  exolve-grid:
    000
    0.0
    000
  exolve-across:
    #a3 [A] Ace (3)
    #a1 [C] Den (3)
  exolve-down:
    #a3 [A] And (3)
    #c3 [B] Ein (3)
```
Similarly, if you have a non-numeric clue label (say Q) for a nodir clue, and
you have provided the locations of _all_ its cells (that is, you have provided
the locations of at least two cells), _and_ these locations belong to an unclued
light in the grid, then the software makes the label of that light be Q.

### Deleted clues
Sometimes, when using nodir clues, you might subsume some across/down clues
entirely within some nodir clues. In such cases, you might want to not specify
any clue for the across/down subsumed clue, and you would not even want the
across/down clue to get highlighted when navigating the grid/clues. You can
mark an across/down clue "deleted" by simply setting it to \*. For example:
```
  exolve-grid:
    TUB
    A.O
    CKY
  exolve-across:
    1 tub (3)
    3 *
  exolve-down:
    1 *
    2 boy (3)
  exolve-nodir:
    #a3 #a2 #a1 #b1 #c1 [1] tacky (5)
  
```

## `exolve-reversals`
The grid implies a sequence of cells for each light (top-to-left for across
clues and top-to-bottom for down clues). You can reverse this orientation for
selected lights by specifying their starting and ending cells on one (or more)
`exolve-reversals` lines. For example:
```
  exolve-reversals: a5-a10 r10c2-r4c2
```
In this example, the across light running in the bottom row from columns
5 to 10 will get reversed, as will the down light running in the second
column from row 10 down to row 4.

Note that the starting and ending cells should be listed (separated by a
hyphen) *in their original, unreversed order.* The reversal modifies
clue/light-numbering, as the number is assigned at the new starting cell
(after reversal).

When you reverse an across clue, its distinctive letter suffix becomes "b"
(for "back") instead of "a". So you can refer to "12b" when linking clues,
when specifying lights with coloured cells, etc. Similarly, the letter
suffix for a reversed down clue becomes "u" instead of "d".

Reversals can also be done for the vertical clues in 3-D crosswords
(see below). They should not be done for general nodir clues where you've
specified the cells (as you can easily just specify the cells in the desired
order).

## `exolve-3d`
A special and popular case of n-dimensional crosswords is "3-D" crosswords, and
Exolve offers direct support to create such puzzles, rendering them in a nice
stack of layers of 2-D grids.

You can specify that a crossword is a 3-D crossword by using the `exolve-3d`
section. The number of "layers" in the 3-D scheme is specified as a parameter,
like `exolve-3d: 3`. This number must be an integer that is bigger than 1 and
must be a divisor of the height of the grid. Additionally, you can control the
appearance of the 3-D grid (which looks like stacked parallelograms, one for
each layer) with two optional parameters that follow the number of layers:
angle (in degrees, default is 55) and each cell parallelogram's height-to-width
ratio (default is 0.75). So, the `exolve-3d` line looks like:
`exolve-3d: <num-layers> [<angle-degrees> [<height-to-width-ratio>]]`.
The following line would make the parallelograms look much more "spaced out":
```
  exolve-3d: 5 45 1.4
```
And this one uses less space vertically, rendering very "squished"
parallelograms:
```
  exolve-3d: 5 35 0.6
```

The grid in a 3-D crossword should be provided layer-by-layer (starting at the
top layer). Note that the height of the grid divided by the number of layers is
the depth of each layer.

The clues in a 3-D crossword should be provided using `exolve-3d-across`,
`exolve-3d-away`, and `exolve-3d-down` clues sections (the `exolve-across`
and `exolve-down` sections should not be used).

For example:
```
  exolve-width: 3
  exolve-height: 9
  exolve-3d: 3
  exolve-grid:
    0 0 0
    0 . 0
    0 0 0

    0 . 0
    . . .
    0 . 0

    0 0 0
    0 . 0
    0 0 0
  exolve-3d-across:
    1 Across clue for a7-c7 (3)
    3 Across clue for a9-c9 (3)
    5 Across clue for a1-c1 (3)
    7 Across clue for a3-c3 (3)
  exolve-3d-away:
    1 Away clue for a7-a9 (3)
    2 Away clue for c7-c9 (3)
    5 Away clue for a1-a3 (3)
    6 Away clue for c1-c3 (3)
  exolve-3d-down: 
    1 Down clue for a7,a4,a1 (3)
    2 Down clue for c7,c4,c1 (3)
    3 Down clue for a9,a6,a3 (3)
    4 Down clue for c9,c6,c3 (3)

```

When you need to specify a clue number + direction in a 3-D crossword (for
example, for linking clues, or for specifying ninas, etc.), you should use the
following 2-letter suffixes: "ac"/"aw"/"dn". You can reverse the orientation of
selected lights in a 3-D crossword, including the lights running vertically
down through the layers. Note that the "normal" (unreversed) orientations are
across, away, and down. For reversed lights, you should use the suffixes "ba"
(for "back"), "to" (for "towards"), and "dn" (for "down").  These suffixes only
work in 3-D crosswords.

A few more notes on 3-D crosswords:

- Clue numbering goes top layer to bottom layer, and within each layer it starts
  at the nearest row and goes back, and within each row, it goes left to right.
- You can use bars to additionally break across/back/away/towards lights (but
  not down/up lights).
- As you can probably tell, "away" and "towards" lights are internally
  implemented as what would have been "down" lights in a 2-D crossword. You
  cannot use the normal 2-D directional suffixes ("a", "b", "d", u") in 3-D
  crosswords, to avoid confusion.
- The specified angle should be in the range [20, 90], and the specified ratio
  must be in the range [0.4, 1.6].
- You cannot have diagramless cells in a 3-D crossword (for now!).
- Internally, Exolve separates the layers using horizontal bars.
- If you specify `exolve-cell-size` then the specified width/height become the
  width/height of the cell's parallelogram, ignoring any height-to-width ratio
  specified on the `exolve-3d` line.
- Hyphens and word-end separators are not displayed in 3-D down/up lights.

## `exolve-explanations`
In a grid that includes solutions, the setter may provide additional notes,
explanations, commentary, etc., in an `exolve-explanations` section. Just like
the [`exolve-preamble`](#exolve-preamble-exolve-prelude) section, this section
also has multiple lines, and these lines can include HTML tags. The contents get
revealed when the solver clicks on "Reveal all".
```
  exolve-explanations:
    This puzzle's hidden message was driven by occasional hiccups in
    some <i>noted</i> interactive solvers.
```

## `exolve-nina`
If a setter has included ninas in the grid, and if they are putting up a version
that has solutions included, they can also specify where the ninas are, and in
that case, a "Show ninas" control button will get displayed. Each nina should
use its own `exolve-nina` line, and the ninas will get displayed in different
colours upon clicking "Show ninas" (as well as "Reveal all").

The cells involved in a nina are specified in the
[extended chessboard notation](#extended-chessboard-notation)
described above. It can also use clue indices like A12 and D33 (with uppercase
A or D preceding the clue number) or like 12a, 12A, 33d, or 33D. Example:
```
  exolve-nina: j5 j7 j9 c10r11 j13
  exolve-nina: a7 b7 c7 d7 e7 A12 16d
```
This example is from a puzzle with two ninas. The first one is in the 10th
column ("j"), and the second one is in the seventh row from the bottom as well
as all the cells in the A12 and D16 clues.

You can optionally pick the colour that the nina cells will have when revealed,
by including it in the list (anywhere). You can use a valid
[HTML colour name](https://www.w3schools.com/colors/colors_names.asp) or code
(but without spaces). Example:
```
  exolve-nina: dodgerblue j5 j7 j9 c10r11 j13
  exolve-nina: a7 b7 c7 d7 e7 A12 16d #ff00a1
```
Note that the colour that you specify will get shown transparently overlaid over
the normal cell colour (white, unless changed with `exolve-option:colour-cell`)
as well as over the active cell colour.

The colouring can be forced to be limited to a bar at the bottom of the cell,
using `exolve-option: colour-only-cell-bottom`.

You can also have ninas that involve arbitrary letters/words from within the
text of the clues or the prelude. This involves a little bit of HTML.
Just enclose the text that you want to highlight as a nina in a "span" tag,
giving it a unique class name, and specify that class name in the `exolve-nina`
(the name should not be a letter followed by a number, so that it is not
confused with the extended chessboard notation or clue indices). For example:
```
  exolve-nina: acrostic-1
  exolve-across
    1 <span class="acrostic-1">W</span>herefore? (3)
    2 <span class="acrostic-1">O</span>pen borders working (2)
    2 <span class="acrostic-1">W</span>indow (8)
```
Span-class-specified and cell-location-specified ninas can be intermixed too,
such as:
```
  exolve-nina: a4 c4 clue-nina
```

## `exolve-colour`, `exolve-color`
Specific cells in the grid may be coloured using this feature. The cells
involved are again specified in the
[extended chessboard notation](#extended-chessboard-notation)
or with clue
indices like A12 and D32 (with uppercase A or D preceding the clue number) or
like 12a, 12A, 33d, or 33D.
```
  exolve-colour: palegreen j5 j7 c10r9 c10r11 j13 A12 16D
```
The colour is specified anywhere in the space-separated list and
can be any valid
[HTML colour name](https://www.w3schools.com/colors/colors_names.asp) or code
(but without spaces).

Note that the colour that you specify will get shown transparently overlaid over
the normal cell colour (white, unless changed with `exolve-option:colour-cell`)
as well as over the active cell colour.

The colouring can be forced to be limited to a bar at the bottom of the cell,
using `exolve-option: colour-only-cell-bottom`.

## `exolve-question`
Often, the setter might have hidden additional information for the solver to
discover (such as ninas), or may simply want to survey solvers about something
(such as their favourite clues). The `exolve-question` section can be used to
do this. Example:
```
  exolve-question: What is the nina that begins with S?
  exolve-question: What is the nina that requests people to find a famous TV series? (3,4) GET LOST
  exolve-question: Your name (30)*
```
In this example, there are three questions. An answer has also been provided for
the second question. The part following the enum ("(3,4)"), if there is an
enum, is treated as the answer (see the
[`exolve-across`/`exolve-down`](#exolve-across-exolve-down-exolve-nodir) section
for details on enums). The answer is not shown in the displayed question. When
the solver clicks "Reveal all", answers to all questions for which answers have
been provided do get revealed.

Questions that specify an enum get displayed with placeholder question-marks
formatted according to the enum: ??? for (3), ??? ?? for (3,2), and ??-??? for
(2,3), when no entry has been made in the answer slot.

If an enum in an `exolve-question` is immediately followed by an asterisk (like
"(30)\*" above—note that there is no space before the asterisk), then the enum
is not displayed to the solver; it is only used to determine the size of the
answer box to show. The placeholder questionmarks are also not shown.

Answers are automatically converted to uppercase. But lowercase answers can
be permitted by adding "[lowercase-ok]" immediately after the enum. For
example:
```
  exolve-question: That quirky poet? (1,1,8) [lowercase-ok] e e cummings
  exolve-question: A long comment from you, please (300)* [lowercase-ok]
```

### Hints in questions

You can include hints in questions, just like in clues. This is done
by providing a sequence of lines immediately under the question, each one carrying
the prefix, `Hint:` (case-insensitive). Each hint can include HTML formatting.
Example:
```
  exolve-question: What is the nina that begins with S?
    Hint: The <i>first</i> hint!
    Hint: The second hint is noticeably longer.
    Hint: Yet Another Hint.
```
When hints are available for a question, and not all hints have yet been shown,
a lightbulb icon is shown at the end of the question. Clicking on this icon
will reveal the next hint. Clicking on any hint will hide all the hints once
again.

As with clue hints, Exolve does not save state about how many hints were shown
for any question, so if you reload the puzzle then all hints restart in the
not-shown state.

If the setter has created an `exolve-submit` section, then answers to each
`exolve-question` are also sent to the submit URL (see below for details).

## `exolve-submit`
Setters/publishers can use the exolve-submit section to receive submissions
from solvers. The format is easily seen from this example:
```
  exolve-submit: https://something k k1 k2
```
The first parameter is the URL. The second parameter k is the key for the
letters entered in the grid. The letters are all strung together, row by row.
Dots for blocked cells are also included. In a diagramless cell, if the
solver has proposed placing a block, then it is represented by "1" in the
solution string. Consider this grid-fill:
```
  ACE
  R.R
  EAR
```
When submitting, the solution letters will be sent as the string "ACER.REAR" for
this example.

Subsqeuent parameters (k1, k2) are the keys for any questions posed using
`exolve-question` sections. So, for this example, if the answers entered for the
`exolve-questions` are ANSWER1, ANSWER2, respectively, then the full URL for
submission will be:
```
  https://something&k=ACER.REAR&k1=ANSWER1&k2=ANSWER2
``` 

The submission is made using HTTP GET.

One easy way to set up submissions is to create a Google Form with one Google
Form question for the solution letters, and one Google Form question for each
`exolve-question` (using "Long answer" or "Short answer" as the question type
in each case). Then, click on the "Get prefilled link" menu option. Fill some
dummy text in each of the form fields shown, and then click on "Get Link." This
will copy a URL like this:
```
https://docs.google.com/forms/d/e/1FAIpQLSeezqRzI7N77Huk8_TYwAB40wp2E6HgQaOsNPMc1KgJp-7O8Q/viewform?usp=pp_url&entry.411104056=sol&entry.464339112=col&entry.861079418=lif&entry.1052922113=nam
```
Delete all the `=<value>` parts from this, and replace the `&` separators with
spaces, to get something like this:
```
  exolve-submit: https://docs.google.com/forms/d/e/1FAIpQLSeezqRzI7N77Huk8_TYwAB40wp2E6HgQaOsNPMc1KgJp-7O8Q/viewform?usp=pp_url entry.411104056 entry.464339112 entry.861079418 entry.1052922113
```
When solvers submit, links of this sort will take them to a Google Forms page
where they have to click again on a "Submit" button. Instead, you can
modify the URL to make a direct submission link, like this:
```
  exolve-submit: https://docs.google.com/forms/d/e/1FAIpQLSeezqRzI7N77Huk8_TYwAB40wp2E6HgQaOsNPMc1KgJp-7O8Q/formResponse?submit=SUBMIT entry.411104056 entry.464339112 entry.861079418 entry.1052922113
```

### Automatically scoring submitted solutions in Google Forms

- Link the form to a spreadsheet (there is an option under "Responses").

- Open the spreadsheet and click on `Extensions > Apps Script`.

- Delete all the skeletal, pre-populated `function myFunction() ..` code lines
  and replace them with the following lines of code:

```
  function SCORE(solution) {
    const expected = 'REPLACE..ME';
    var matched = 0;
    for (var i = 0; i < expected.length; i++) {
      if (i >= solution.length) {
        break;
      }
      if (expected.charAt(i) == solution.charAt(i) &&
          expected.charAt(i) != '.') {
        matched++;
      }
    }
    return matched;
  }
```

- Change the `REPLACE..ME` text to be the solution string for the crossword. You
  can submit an all-correct entry to see what this should be (essentially, all
  the letters strung together, row-by-row, with a "." for every black cell. So,
  for a 15x15 grid, there should be 225 letters + periods in this string.

- Save the project and deploy it, giving it a name. [See these instructions if you
  run into any
  problems](https://developers.google.com/apps-script/guides/sheets/functions).

- Now, add a column to the spreadsheet beyond the last column. Give it the heading
  "Score". Use the formula `=SCORE(B2)` in the second row, and then extend the
  formula to all the rows. This column will now show the number of correct letters
  for each submission.

## `exolve-option`
In this single-line, repeatable section, the setter can specify certain options.
Multiple, space-separated options may be provided on each exolve-option line.
For options that need a value (provided after a colon), there should not be
any leading space after the colon. Option names and values are case-sensitive.
The list of currently supported options is as follows:

- **`add-extraction-slots[:<chars>]`** Use this to add "extraction slots"
  prior to each clue, where solvers can record something (such as a letter
  somehow extracted from each clue). The number of slots can be specified with
  the optional `<chars>` parameter (default is 1). The recorded entries are
  saved in the state.
- **`allow-chars:<chars>`** If this option is specified, then we allow solvers
  to enter any of the characters (which would typically be special characters
  or digits)  listed in `<chars>`. For example, `allow-chars:#!7` will allow the
  characters `#`, `!`, and `7` to be used in the grid and will allow users to
  type them. If any of these special characters is also a decorator or is a
  character with a special meaning in grid specifications (i.e., one of
  `|_+@!~*.?`), then to specify it in the grid, you have to prefix it with `&`.
- **`allow-digits`** If this option is specified, then we allow solvers to enter
  digits in cells.
- **`clues-at-right-in-two-columns`** Deprecated option that has no effect now
  as we always try to place he clues to the right if there is space.
- **`clues-panel-lines:<N>`** Limit the across/down/nodir clues boxes to
  a maximum of about N lines of text, adding scrollbars if needed.
- **`colour-<name>:<c>` or `color-<name>:<c>`** Set the
  colour of the element named &lt;name&gt; to &lt;c&gt;, which should be a
  valid HTML colour name/code (do not include spaces within it though). See the
  "Colour schemes" subsection below for details.
- **`colour-only-cell-bottom`** or **`color-only-cell-bottom`** If this option
  is specified, then for cell colouring (for cells that have exolve-colour
  specified or for cells that are parts of ninas), we do not colour the
  whole cell; instead, we just colour a bar at the bottom of the cell. This
  can be useful for printing too, as colouring the whole cell tends to blur
  the text in it when printing). This option is ignored in 3-d (for now).
- **`columnar-layout`** Deprecated. This option was used to create a
  newspaper-like layout, but it never worked reliably across platforms.
  You still get nice, "flowing" layouts when printing.
- **`diagramless-bars`** Allow bars to be added to diagramless cells. See
  [`Diagramless cells`](#diagramless-cells) for details.
- **`diagramless-asymmetric`** By default, diagramless-block (and bar) additions
  and removals trigger the same action on the symmetric counterpart of the cell.
  Setting this option avoids triggering this symmetric action.
- **`scale-up-grid:<always|never>`**: For most crosswords, Exolve will scale up
  the grid to fill the available width (up to a max limit), except in these
  cases:
  - It's a "temp" puzzle (which stops this behaviour in Exet too).
  - The user has passed a customizer function.
  - The user has specified offsetLeft/grid-bounds.
  - There are shaped cells.
  - It's a 3d grid.
  You can use the `scale-up-grid:always` option to try scaling even in the above
  cases—except for "temp" puzzles (such as in Exet), which are never scaled up
  (do verify that the behaviour looks OK). If you prefer not scaling up
  at all, then use the `scale-up-grid:never` option.
- **`extra-space-on-top:<N>`** Add N extra pixels space above the panel
  containing the grid and the clues (and below the title/preamble part).
  Defaults to 0. Note that the standard space there is 56 pixels; this is extra,
  and can be negative (if you want to reduce it from 56 pixels).
- **`font-family:<ff>`** Set the font-family CSS value (for clues, preamble,
  etc.). You can set this to **inherit** to override Exolve's default of
  **serif**.
- **`font-size:<fs>`** Set the font-size CSS value (for clues, preamble,
  etc.). Exolve's default is **16px**. Some elements can be independently
  zoomed using [controls in the Exolve section](#zooming-individual-sections).
- **`grid-background:<c>`** 
  This option is deprecated and ignored now. Please use color-background
  (see above).
- **`hide-copy-placeholder-buttons`** This is an option that is only applicable
  when there are nodir clues without cells explicitly specified. It turns off
  the display of buttons to copy placeholder texts in those cases (see the
  subsection below on "Jigsaw puzzle clues").
- **`hide-inferred-numbers`** If this option is specified, then the software
  does not display any clue numbers that were automatically inferred. Setters
  using non-numeric clue labels may want to specify this option.
- **`highlight-overwritten-seconds:<s>`** Set the time for which overwritten
  cell entries (i.e., values changed from non-blank to a different non-blank
  letter) are highlighted. The parameter `<s>` should be a number >= 0 (seconds).
  If 0, this highlighting behaviour is turned off. The default is 5 seconds.
- **`ignore-enum-mismatch`** If this option is specified, then any generated
  warnings about enum-mismatches are suppressed.
- **`ignore-unclued`** If this option is specified, then any generated warnings
  about missing clues are suppressed.
  **`no-auto-solution-in-anno`** In a grid with solutions, we automatically
  show the solution next to the clue, when "Reveal all!" or "Reveal this" is
  used. Set this option to disable that. Useful if you want to control
  how the solution appears in the anno. Also see the note on "anno" in the
  section on clues.
- **`no-nina-button`** In a grid with ninas, a nina-toggling button gets
  shown normally. You can suppress the creation of this button by using this
  option. If you do have ninas and you've used this option, once "Reveal all"
  is used, the button does get shown (in case the user wants to hide the ninas,
  say for printing). If at that point, the user does "Hide ninas" or
  "Clear all", then the nina button is hidden again.
- **`show-ninas-on-reveal-all`** In a grid with ninas, "Reveal all" does not
  reveal ninas automatically (allowing the solver to look for them). Setting
  this option makes the ninas get revealed upon clicking "Reveal all".
- **`no-smart-coloring`** or **`no-smart-colouring`** If this option is
  specified, then we do not try ["smart colouring"](#smart-colouring).
- **`offset-left:<N>`** Draw the grid with this much space to the left and
  to the right (N pixels). Useful for drawing additional art around the grid
  using `customizeExolve()`, for example.
- **`offset-top:<N>`** Draw the grid with this much space above and under
  it (N pixels). Useful for drawing additional art around the grid using
  `customizeExolve()`, for example.
- **`override-number-<name>:<N>`** An advanced override function that will
  set the property named `<name>` in the puzzle to the numeric value `<N>`.
  This can be used to override properties for which there is no explicit
  dedicated option, such as `GRIDLINE`.
- **`print-completed-3cols` and `print-incomplete-2cols`** These option
  are deprecated now as we allow the user the pick columnization while printing
  (apart from the default "Auto" option). See [`Printing`](#printing) for more
  details.
- **`rebus-cells`** Allow multiple letters to be entered in cells. See
  [`Rebus cells`](#rebus-cells) for details.
- **`show-cell-level-buttons`** If this option is specified, then "Check cell"
  and "Reveal cell" buttons are also shown, in an extra row of buttons, for
  crosswords with solutions provided.
- **`top-clue-clearance:<N>`** Add N pixels space between the top of the grid
  and the bottom of the clue shown on top. Defaults to 0. You can set this
  to something like `20`, but note that if the clue text is very long then
  this setting will get overridden.
- **`top-clue-wysiwyg`**: Show the top clue inside a DIV block and make it look
  just like it does in the clues lists: tabular, with the the clue number being
  in a slim column by itself, and the rest of the clue (including any embedded
  BR tags) in a wide adjoining column. Without this option, BR tags in clues
  are converted to slash ("/") characters when shown above the grid.
- **`webifi`** Provide a "Webifi" link under the crossword. See the
  [Webifi section](#webifi) for details.

### Colour schemes
Using a bunch of `exolve-option: colour-<name>:<c>` (or, of course,
`exolve-option: color-<name>:<c>`) options, the colour scheme of
a puzzle can be altered comprehensively. The following table lists all possible
supported values for `colour-<name>`, their default values (that you would
be overriding), and descriptions.

| Option                     | Default value | What gets coloured                |
|----------------------------|---------------|-----------------------------------|
| `colour-active`            | mistyrose     | Squares for the light(s) currently active.|
| `colour-active-clue`       | mistyrose     | The current clue(s) in the clues list get(s) this as background colour.|
| `colour-anno`              | darkgreen     | The text of the annotations.       |
| `colour-arrow`             | mistyrose     | The right- or down-arrow (or left-, or up-arrow in crosswords with reversals) in the cell where the solver is typing.|
| `colour-background`        | black         | The background: blocked cells and bars.|
| `colour-button`            | #4caf50       | Buttons (Check/Reveal etc).       |
| `colour-button-hover`      | darkgreen     | Buttons with mouseover.           |
| `colour-button-text`       | white         | The text in buttons.              |
| `colour-nav-button-border` | darkgreen     | Border of next/prev nav buttons.  |
| `colour-nav-button-text`   | #4caf50       | Text of next/prev nav buttons.    |
| `colour-nav-button-bg`     | transparent   | Background of next/prev nav buttons.|
| `colour-nav-button-bg-hover`| mistyrose    | Background of next/prev nav buttons when hovering.|
| `colour-caret`             | gray          | The flashing cursor in the cell where the solver is typing.|
| `colour-cell`              | white         | Light cells.                    |
| `colour-circle`            | gray          | Any circles drawn with the @ decorator.|
| `colour-circle-input`      | gray          | Same as above, in the cell where the solver is typing.|
| `colour-currclue`          | white         | Background for the current clue above the grid.|
| `colour-def-underline`     | #3eb0ff       | The underline in a revealed definition within a clue.|
| `colour-dgmless-divider`   | darkred       | Colour of user-placed or revealed bars/blocks in diagramless puzzles.|
| `colour-hint`              | dodgerblue    | The text of the hints.       |
| `colour-hint-bulb`         | dodgerblue    | The text of the hint icon (only relevant if you override the default icon, which is a lightbulb, with text). |
| `colour-imp-text`          | darkgreen     | "Important" text: setter's name, answer entries, grid-filling status.|
| `colour-input`             | #ffb6b4       | The light cell where the solver is typing.|
| `colour-light-label`       | black         | The number (or nun-numeric label) of a clue, in its first cell. |
| `colour-light-label-input` | black         | Same as above, in the cell where the solver is typing.|
| `colour-light-text`        | black         | The typed solution letters in lights.|
| `colour-light-text-input`  | black         | Same as above, in the cell where the solver is typing.|
| `colour-orphan`            | linen         | The background colour of the current clue(s) without known location(s) in the grid.|
| `colour-overwritten-end`   | #bb00bb       | The end-colour of the animation to highlight overwritten cells.|
| `colour-overwritten-start` | #ff00ff       | The start-colour of the animation to highlight overwritten cells.|
| `colour-prefill`           | blue          | Any letters pre-filled with the ! decorator.|
| `colour-separator`         | blue          | The hyphens and dashes in multi-word lights. |
| `colour-small-button`      | inherit       | Small buttons in the current clue(s).|
| `colour-small-button-hover`| lightpink     | Small buttons with mouseover.     |
| `colour-small-button-text` | darkgreen     | The text in small buttons.        |
| `colour-solution`          | dodgerblue    | The solution part of the anno, as well as entries in placeholder blanks.|
| `colour-solved`            | dodgerblue    | The clue number in the list of clues or top-clue, once the clue has been solved.|
| `colour-curr-unsolved`     | darkred       | The clue number in the top-clue, when unsolved.|
| `colour-concise-clue`      | darkred       | Colour for concise versions of long clues.|
| `colour-phone-kb-bg`       | whitesmoke    | Phone keyboard (shown in English only): background colour. |
| `colour-phone-kb-btn-border`| #mistyrose   | Phone keyboard (shown in English only): button border and help-text background. |
| `colour-phone-kb-btn-bg`   | #fafafa       | Phone keyboard (shown in English only): button background. |
| `colour-phone-kb-btn-text` | black         | Phone keyboard (shown in English only): button text. |
| `colour-phone-kb-btn-bg-active`| #ffb6b4   | Phone keyboard (shown in English only): button background when active. |

When you set any of the above options, that modification applies to
both the "light mode" and the "dark mode" (see next section). If you want
to only modify a color in light mode or in dark mode, then use
`exolve-option: colour-light.<name><c>` or
`exolve-option: colour-dark.<name><c>`.

Setting `colour-arrow` and `colour-caret` to the same colour as `colour-input`
will make them invisible (if so desired).

For example, the following options will make the rendering look quite
similar to the Guardian's colour scheme (as of May 2020).
```
  exolve-option: colour-active:lightyellow
  exolve-option: colour-input:#bb3b80 color-arrow:lightyellow
  exolve-option: colour-light-label-input:white
  exolve-option: colour-light-text-input:white
  exolve-option: colour-button:#bb3b80 color-button-hover:purple
```

### Dark and light modes

If we detect that the crossword is getting rendered in dark mode, then we make
a few tweaks to the colours. The detection is based upon whether the average
value of RGB for the font colour (on the root Exolve DIV element) is >= 155.

The tweaks made are to the following colours:

- Colour `currclue` is set to black (but see "Smart colouring" below).
- Colour `curr-unsolved` is set to pink.
- Colour `active-clue` is set to #663366.
- Colour `orphan` is set to #663300.
- Colour `anno` is set to lightgreen.
- Colour `imp-text` is set to lightgreen.
- Colour `small-button-text` is set to lightgreen.
- Colour `small-button-hover` is set to #330066.
- Colour `nav-button-border` is set to whitesmoke.
- Colour `nav-button-text` is set to whitesmoke.

As mentioned in the previous section, when you override a colour with
`exolve-option: colour-<name>:<c>`, it gets overridden for both light mode
and dark mode. If you only want to specify an overriding colour for light
mode (or dark mode) then use
`exolve-option: colour-light.<name><c>` (or
`exolve-option: colour-dark.<name><c>`).

Note that dark mode detection and handling is done when the crossword is
first rendered. If the user changes the browser theme's dark mode settings,
then the page would need to be reloaded for the crossword rendering to be
updated.

### Smart colouring

Smart colouring is on by default. Currently, it just affects the colour of
the background of the top clue, possibly overriding whatever was set in
`colour-currclue` (the light/dark mode defaults for which are white/black
respectively).

We try to set the background colour of the top clue to be the same colour
as the parent element of the root Exolve DIV element, if there is sufficient
contrast between that colour and the font colour. Here's the heuristic
algorithm used for doing this:
```
  bg = Colour of the background of parent of root element. This is
       found by going up to higher level parents if the current
       level's background is transparent. If the result is transparent,
       then we set bg to white.
  bgBrightness = Average of RGB values in bg.
  fgBrightness = Average of RGB values in font colour.

  if ((fgBrightness < 155 && bgBrightness >= 200) ||
      (fgBrightness >= 155 && bgBrightness < 75)) {
    this.colorScheme['currclue'] = bg;
  }
```

Note that if you're using images to create backgrounds, then this heuristic
may not work, so, in that case, you should use
`exolve-option: no-smart-colouring`.

## `exolve-language`

You can create crosswords in pretty much any language apart from English,
using Exolve. You need to specify a line that looks like:
```
  exolve-language: <lang> <Script> [<max-char-codes-per-letter>]
```
Here, &lt;lang&gt; is a
[language code](https://www.w3schools.com/tags/ref_language_codes.asp)
such as "ru" or "hi" and &lt;Script&gt; is the name of the
[Script](https://tc39.es/ecma262/#table-unicode-script-values)
to use for that language, such as "Devanagari" or "Cyrillic".
Examples:
```
  exolve-language: hi Devanagari
```
```
  exolve-language: ru Cyrillic
```

On an exolve-language line, you can optionally specify a third parameter,
`<max-char-codes-per-letter>`. In some languages such as those using the
Devanagari script, multiple unicode characters are combined together to
form a single compound letter (for example, स्सा in Devanagari is made up 
of four characters). In these situations, you can specify
&lt;max-char-codes-per-letter&gt; as the limit on how many characters you want
to allow to go into a composite letter, at most. For Devanagari, the software
already sets this to 5 (but you can override that if you specify a value
here). When &lt;max-char-codes-per-letter&gt; is greater than 1, you can append
to existing characters within a cell by pressing the Shift key, or by
double-clicking in the cell. If a cell already has a multi-char letter in
it, then you can append more characters to it (or delete existing them)
when you come to it by clicking on it or via auto-advancing from an
adjacent cell (i.e., the Shift key or double-click are not needed in that
case).

You may also want to provide
[placeholder blanks](#forcing-the-display-of-placeholder-blanks)
for languages such as Hindi that have compound letters. Exolve recognizes
multi-character letters separated by spaces within placeholders. So,
if you have a 3-letter clue, and the placeholder text contains
"उ स्ता द"
then copying this into a 3-letter entry will place 
"उ" in the first cell,
"स्ता" in the second cell, and
"द" in the third cell.

When you use a language other than English, you may also want to change the
text displayed in various buttons etc. to that language. You can do that
using an `exolve-relabel` section (see below). Further, you may want to let
solvers know that they have to use a suitable input mechanism for the
Script you have specified (Google Input Tools works well on Chrome).

## `exolve-relabel`

You can change the text (and hover-text) of any button or label or any message
in the Exolve interface. This is particularly useful if you want to set a
crossword in a language other than English. Every piece of text has a name,
and you can change it using this syntax within an `exolve-relabel` section:
```
    <name>: <new label>
```
The section can contain multiple relabeling lines. Example:
```
  exolve-relabel:
    clear: <b>Erase</b> this entry
    clear.hover: Careful!
    across-label: <i>Swimming Across!</i>
    down-label: <i>Sinking Down (नीचे)!</i>
    submit.hover: Think twice before submitting
```
Here are all the names of pieces of text that you can relabel:
| Name             | Default text                         |
|------------------|--------------------------------------|
| `clear`          | Clear this                           |
| `clear-sml`      | Clear                                |
| `clear.hover`    | Clear highlighted clues and cells. Clear crossers from full clues with a second click. Shortcut: Ctrl/Cmd-q.|
| `clear-all`      | Clear all!                           |
| `clear-all.hover` | Clear everything! A second click clears any placeholder entries in clues. Shortcut: Ctrl/Cmd-Q.|
| `check`          | Check this                           |
| `check-sml`      | Check                                |
| `checkcell`      | Check cell                           |
| `check.hover`    | Erase mistakes in highlighted cells. Long-click to check the just current cell.|
| `checkcell.hover`| Erase the current cell if it's incorrect. |
| `check-all`      | Check all!                           |
| `check-all.hover`| Erase all mistakes. Reveal any available annos if no mistakes.|
| `copy-notes`     | Copy notes|
| `copy-notes.hover`| Copy these notes to the clipboard, including any formatting.|
| `email-notes`    | Email notes|
| `email-notes.hover`| Compose an email containing these notes as plain text. You can edit the draft before sending.|
| `email-notes-recipients.hover`|Draft recipient(s): |
| `reveal`         | Reveal this                          |
| `reveal-sml`     | Reveal                               |
| `revealcell`     | Reveal cell                          |
| `reveal.hover`   | Reveal highlighted clue/cells. Long-click to reveal the just current cell.|
| `revealcell.hover`| Reveal the solution letter in the current cell. |
| `show-ninas`     | Show ninas                           |
| `show-ninas.hover` | Show ninas hidden in the grid/clues.|
| `hide-ninas`     | Hide ninas                           |
| `hide-ninas.hover` | Hide ninas shown in the grid/clues. |
| `reveal-all`     | Reveal all!                          |
| `reveal-all.hover` | Reveal all solutions, available annos, answers, notes! |
| `hint-bulb.hover`| Click to see a hint. |
| `hint.hover`| Click to hide hints. |
| `hint`           | Hint |
| `hint-bulb`      | &#128161; |
| `submit`         | Submit                               |
| `submit.hover`   | Submit the solution!                 |
| `setter-by`      | By                                   |
| `curr-clue-prev` | &lt;                              |
| `curr-clue-prev.hover` | Previous clue.                 |
| `curr-clue-next` | &gt;                              |
| `curr-clue-next.hover` | Next clue.                     |
| `squares-filled` | Squares filled                       |
| `across-label`   | Across                               |
| `down-label`     | Down                                 |
| `3d-ac-label`     | Across & Back                       |
| `3d-aw-label`     | Away & Towards                      |
| `3d-dn-label`     | Down & Up                           |
| `nodir-label`    | Other [omitted if only nodir clues are present]|
| `tools-link`     | Exolve                               |
| `tools-link.hover` | Crossword software: [VERSION]: Show/hide panel with info/help and links to report a bug, manage storage, etc.|
| `tools-msg`      | [Longish list of all control keys, and more...]|
| `appearance`     | Appearance |
| `zoom-msg`       | Apply zoom |
| `overwritten-msg`| [Longish explanation of how an overwritten entry is briefly shown in a different colour...]|
| `alts.hover`     | This is an alternative solution to the clue. Clicking on it will set any currently visible letters in it to this variant. If the setter has created an alternative solution group with more than one cell (group numbers are shown in superscripts of solution variants) then clicking will set all revealed visible letters in the group to reflect this variant.|
| `crossword-id`   | Crossword ID                         |
| `notes`          | Notes                                |
| `notes.hover`    | Show/hide notes panel.               |
| `notes-help`     | Ctrl/Cmd-/ takes you to the current clue's notes (or overall notes) and back (if already there). Ctrl/Cmd-\* adds a * prefix to the current clue's notes. Hovering over a clue's notes shows the clue as a tooltip.|
| `jotter`         | Jotter                               |
| `jotter.hover`   | Show/hide a jotting pad that also lets you try out anagrams and subtractions.|
| `jotter-text.hover`|You can shuffle letters by clicking above. If you enter something like "Alphabet - betas  =" then it will be replaced by "lpha - s" (subtraction of common letters). |
| `maker-info`     | Exolve-maker info                    |
| `host-info`      | Hosted by                            |
| `manage-storage` | Manage local storage                 |
| `manage-storage.hover` | View puzzle Ids for which state has been saved. Delete old saved states to free up local storage space if needed.|
| `manage-storage-close` | Close (manage storage)         |
| `manage-storage-close.hover` | Close the local storage management panel.|
| `exolve-link`    | Exolve-on-GitHub                     |
| `exolve-link.hover`| Visit the Exolve open-source repository on GitHub, with a detailed user guide.|
| `report-bug`     | Report-Bug                                  |
| `report-bug.hover`| Report a bug on the GitHub page for Exolve |
| `exolve-exet-etc`| Community |
| `exolve-exet-etc.hover`| Exolve-Exet-Etc: a Google Group to get release updates, discuss usage and features for Exolve, Exet, etc.|
| `webifi`         | Webifi                               |
| `webifi.hover`   | Show/hide "Webifi", the interactive-fictionesque text/audio interface.|
| `saving-msg`     | Your entries are auto-saved in the browser's local storage.|
| `saving-bookmark`| You can share the state using this link:|
| `saving-url`     | URL                                  |
| `shuffle`        | Jotting pad: (click here to shuffle) |
| `shuffle.hover`  | Shuffle selected text (or all text, if none selected).|
| `across-letter`  | a                                    |
| `down-letter`    | d                                    |
| `back-letter`    | b                                    |
| `up-letter`      | u                                    |
| `3d-ac`          | ac                                   |
| `3d-ba`          | ba                                   |
| `3d-aw`          | aw                                   |
| `3d-to`          | to                                   |
| `3d-dn`          | dn                                   |
| `3d-up`          | up                                   |
| `mark-clue.hover` | Click to forcibly mark/unmark as solved. <sub>(Only used for clue labels on clues that do not have all their cell-associations known)</sub>|
| `placeholder.hover` | You can record your solution here before copying to cells. |
| `placeholder-copy` | &#8690; |
| `placeholder-copy.hover`| Copy into currently highlighted cells. |
| `confirm-clear-all` | Are you sure you want to clear every entry!? |
| `confirm-clear-all-orphans1` | Are you sure you want to clear every entry!? (Placeholder entries in clues will not be cleared. To clear the placeholders, click on clear-all again after clearing the grid.) |
| `confirm-clear-all-orphans2` | Are you sure you want to clear every entry including all the placeholder entries in clues!? |
| `confirm-clear-all` | Are you sure you want to clear every entry!? |
| `confirm-clear-all-orphans1` | Are you sure you want to clear every entry!?  (The placeholder entries will not be cleared. To clear the placeholders, click on clear-all again after clearing the grid.) |
| `confirm-clear-all-orphans2` | Are you sure you want to clear every entry including all the placeholder entries!? |
| `confirm-check-all` | Are you sure you want to clear mistakes everywhere!? |
| `confirm-mismatched-copy` | Are you sure you want to do this mismatched copy (#letters-from : #cells-to)? |
| `confirm-show-ninas` | Are you sure you want to reveal the nina(s)!? |
| `confirm-reveal-all` | Are you sure you want to reveal the whole solution!? |
| `confirm-submit` | Are you sure you are ready to submit!? |
| `confirm-incomplete-submit` | Are you sure you want to submit an INCOMPLETE solution!? |
| `confirm-delete-id` | Delete puzzle state for puzzle id |
| `confirm-delete-older` | Delete all puzzle states saved before |
| `confirm-state-override` | Do you want to override the state saved in this device with the state found in the URL?|
| `warnings-label` | Please fix, or use "ignore-unclued" / "ignore-enum-mismatch" [options](#exolve-option):|
| `warnings.hover` | Issues detected: click &times; to dismiss.    |
| `print` | Print                                                  |
| `print.hover` | Show/hide panel for printing or creating a PDF or saving grid image to PNG/SVG file. |
| `print-heading` | Print or create a PDF:                         |
| `print-size` | Page size:                                        |
| `print-grid-scale` | Force grid scale to:                        |
| `print-grid-scale.hover` | Instead of figuring out a good grid-scale factor (from width/height/etc.), force it to this value. |
| `print-only-grid`| Only grid                                     |
| `print-only-clues`| Only clues                                   |
| `print-all`| Grid and clues                                      |
| `print-margin`| Margin (inches, up to 4 numbers)                 |
| `print-margin.hover`| The numbers are in inches, and are for top, right, bottom, left. Missing numbers are taken from symmetry or last available values. |
| `print-font` | Font size:                                        |
| `print-font-auto` | Auto (fill page)                             |
| `print-font-normal` | Normal                                     |
| `print-font-large` | Large                                       |
| `print-font-xlarge` | Extra Large                                |
| `print-font-small` | Small                                       |
| `print-font-other` | Other                                       |
| `print-portrait` | Portrait        |
| `print-landscape` | Landscape      |
| `print-cols` | Columns:               |
| `print-cols-hover` | Number of columns. [Auto] picks reasonable values based upon the state of the puzzle and the page orientation. For three columns, you can decide whether the grid should span 1 or 2 of them.|
| `print-cols-auto` | Auto           |
| `print-cols-2`    | 2 (grid in 1)  |
| `print-cols-3-1`  | 3 (grid in 1)  |
| `print-cols-3-2`  | 3 (grid in 2)  |
| `print-crossword` | Print crossword                              |
| `print-crossword.hover` | Print just this crossword, hiding any content outside it (Ctrl/Cmd-b). |
| `print-page` | Print page                                        |
| `print-page.hover` | Print the whole page (Ctrl/Cmd-p).     |
| `print-page-wysiwyg-label` | Print the page as-is:               |
| `print-page-wysiwyg` | Print wysiwyg                             |
| `print-page-wysiwyg.hover` | Print the whole page without reformatting the crossword (none of the settings above are used).|
| `print-title` | Title                                            |
| `print-setter` | Setter                                          |
| `print-preamble` | Preamble                                      |
| `print-explanations` | Explanations                              |
| `print-copyright` | Copyright                                    |
| `print-questions` | Questions                                    |
| `print-header` | Extra header                                    |
| `print-header.hover` | Any HTML you provide here will be inserted in the beginning of the puzzle frame before printing |
| `print-footer` | Extra footer                                    |
| `print-footer.hover` | Any HTML you provide here will be inserted at the end of the puzzle frame before printing |
| `print-inksaver`| Inksaver                                       |
| `print-qrcode`| Add QR code for this puzzle's URL            |
| `print-qrcode-details`| The QR code (rendered to the right) will be printed to the |
| `print-qrcode-in-botleft`| bottom-left of the puzzle |
| `print-qrcode-in-botright`| bottom-right of the puzzle |
| `print-qrcode-cta-label`| Call to action                         |
| `print-qrcode-cta`| Solve online                                 |
| `print-qrcode-size`| QR code size:                               |
| `print-url-qrcodes`| Convert Explanations URLs to QR codes   |
| `print-url-qrcodes-heading`| Links            |
| `print-grid-img`| Print grid to image file:   |
| `print-grid-img-file-name`| exolve-grid       |
| `print-grid-img-save`| Print grid             |
| `show-notes-seq`| Show clue-solving sequence: |
| `show-notes-entries`| Show entered solutions: |
| `show-notes-times`| Show clue-solving times:  |
| `concise-clue.hover`| Some clue text has been trimmed here for brevity. You can see the full clue by clicking on it.|
| `preamble-link`     | &Darr;Intro          |
| `phone-kb-help`     | [Longish help message for Exolve's on-screen keyboard...]|


The `.hover`-suffixed names are for tooltips. The relabelings for these should
not include any HTML markup.

The `confirm-` prefixed messages are all for dialogs seeking confirmation. They
all have one special feature: if you set them to be emoty strings, then the
confirmation step is skipped and the action is directly taken. For example:
```
  exolve-relabel:
    confirm-check-all:
```
The above will skip the confirmation step when the solver clicks on "Check all!"

## `exolve-maker`

In this multiline section, you can include arbitrary metadata about the
puzzle's construction. The Exet crossword construction web app uses this section
to record some info such as its version and the lexicon it used. The metadata
can be seen after clicking the Exolve button.

## `exolve-host`

If your provide this, it will be displayed in a "Hosted by: ..." line within
the section shown after clicking the Exolve button. It can have HTML tags.

Example:
```
  exolve-host: <a href="https://xlufz.ratnakar.org/exost.html">Exost</a>
```

## `exolve-force-hyphen-right`, `exolve-force-hyphen-below`, `exolve-force-bar-right`, `exolve-force-bar-below`

Each of these sections is a single-line section that contains a list of cells.
This allows you to force the creation of separator hyphens/bars even if not
indicated by the enums. This might be useful in diagramless puzzles (Exolve
does not try to infer hyphen/bar locations from clues in diagramless puzzles),
or if, for example, you do not want to give away the full enum for some clues,
but just want to provide some/all of the separators. Example:
```
  exolve-force-hyphen-right: a5 c4
  exolve-force-bar-below: a5 c4 d8
```

Note that if you want to do the opposite of this—that is, if you want to
suppress hyphens/bars implied by an enum, then use the trick [described
earlier](#suppressing-enums-or-separators).

## `exolve-cell-size`

Normally, crosswords are displayed using square cells with width and height
equal to 31 pixels. For some large grids and/or small displays, the software
may use a smaller cell size.

You can override the cell size and set it to any width and height (that is, you
can create rectangular cells that are not squares too) using
`exolve-cell-size`. For example:
```
  exolve-cell-size: 31 43
```
The first parameter is the cell width and the second parameter is the cell
height. Both values must be at least 10.

## `exolve-grid-spacing`

Normally, the horizontal spacing between grid cells is `cellW + GRIDLINE`
and he vertical spacing is `cellH + GRIDLINE`. You can override these as
follows:
```
  exolve-grid-spacing: 15.5 15.5
```

You would typically do this only when using non-standard cell shapes with
[`exolve-shaped-cell`](#exolve-shaped-cell).

## `exolve-grid-bounds`

Normally, the horizontal and vertical extents of the grid can be computed
using width, height, and cell dimensions/spacing. However, if you're using
[`exolve-shaped-cell`](#exolve-shaped-cell) *and* are placing some cells
individually by specifying `[<shape-index>,x,y]` in `exolve-grid`, then
you need to specify the overall bounds of the grid using this section as
the default calculations may not yield the correct bounds.
```
  exolve-grid-bounds: 400 320
```

## `exolve-cell-decorator`

You can create arbitary shapes and patterns to add to selected cells,
using `exolve-cell-decorator` lines. Each such line specifies one or more SVG
elements, that assume the cells's top-left coordinates are (0,0). Exolve
will take care of rendering the decorator at each cell where it is placed.
The cell decorators created like this are implicitly numbered 1, 2, ... (in
the order in which they are listed). They can be applied to arbitrary cells
within the `exolve-grid` section, by suffixing the cell's specs with
`{k1,k2,...}`, with `k1`, `k2`, etc., being the decorator numbers for the
decorators to be added to the cell.

For example, the following will create a dash at the bottom right of
each cell in the bottom row, and a small circle at the top of each cell in
the last column:

```
exolve-width: 4
exolve-height: 4
exolve-cell-decorator: <line stroke="blue" x1="20" y1="28" x2="26" y2="28">
exolve-cell-decorator: <circle cx="15.5" cy="4" r="2.5">
exolve-grid:
  0    0    0    0{2}
  0    .    .    0{2}
  0{1} 0{1} 0{1} 0{1,2}
```

Note that a cell normally has dimensions of `cellW (31)` by `cellH (31)`.

While such decorators can be used in any grid, they are especially useful
when you want to create grids that contain non-standard-shaped cells created
using `exolve-shaped-cell`. Because, for such cells, you need to place any
separator bars explicitly, and `exolve-cell-decorator` is the mechanism
for doing that. You can see a complete example in
[`test-shaped-cells.html`](test-shaped-cells.html).

The decorator is made clickable by default—i.e., clicking on it would activate
the light cell it belongs to. If you want to make a decorator non-clickable,
perhaps because you want to create a long shape that spans multiple cells,
then just add the prefix `non-clickable`, like this:
```
exolve-cell-decorator: non-clickable <line stroke="red" x1="20" y1="28" x2="26" y2="28">
```

Note that cell-decorators can be added to light cells as well as dark cells.
When added to a dark cell, clicking would lead to deactivation of any current
clue/cell (can be disabled with `non-clickable`).

The grid is rendered in raster order (row-wise, and within each row,
column-wise). This means that decorators in cells occurring later in the
order should be used, when you have decorators that need to overflow into
adjoining cells (otherwise the overlap will get hidden). See the long green
vertical lines in the example in
[`test-cell-decorators.html`](test-cell-decorators.html).

You can also add cell-specific parameters to cell decorators. Basically, you
can use markers like `$1` (`$2`, etc.) anywhere in the `exolve-cell-decorator`
specs. And then, in the `exolve-grid` entry for a cell that's decorated with
a parameterized decorator, you can specify values for the parameters by
appending the decorator number with `:val` (or `:val1:val2` if there are
multiple parameters). The only constraint is that the parameters cannot include
spaces (as all spaces get stripped off when parsing lines within `exolve-grid`)
and cannot include colons or commas. If you need to have the dollar symbol
itself within a decorator, then use `$0`. Here's an example:

```
exolve-cell-decorator: <line stroke="$1" x1="20" y1="28" x2="26" y2="28">
exolve-cell-decorator: <text x="5" y="14.1">$1$0</text>
exolve-grid:
  0        0         0        0{2:42}
  0        .         .        0{2:!!}
  0{1:red} 0{1:blue} 0{1:red} 0{1:blue,2:*}
```

## `exolve-postscript`
If this section is provided, it gets rendered under the whole puzzle. Like
`exolve-preamble`, this is also a multiline section and can include arbitrary
HTML. Example:
```
  exolve-postscript:
    <ul>
     <li><a href="puzzle-41.html">Previous puzzle</a></li>
     <li><a href="index.html">Home</a></li>
     <li><a href="puzzle-43.html">Next puzzle</a></li>
   </ul>
```

## `exolve-shaped-cell`
This can be used to create a non-standard cell shape (e.g., hexagonal,
triangular, circular, etc.).

A shaped cell is assumed to be disconnected from all its neighbours. So, a
shaped cell can only be made a part of a `nodir` light. This is done because
connectivity is too complex when arbitrary shapes are tiled together.

For example, consider this grid with diamond-shaped cells.

```
/\/\/\
\/\/\/
 \/\/
  \/
```

To create this grid, we use W = 5, H = 3. Note that the width is 5 (not 3) to
account for all possible cell locations, using a fine-grained grid that allows
the diamonds in odd rows to be not aligned vertically with the diamonds in even
rows. We override grid spacing with `exolve-grid-spacing` to enable the above
tiling.  We also suppress the appearance of grid lines by setting the background
to be transparent.

```
  exolve-width: 5
  exolve-height: 3
  exolve-option: color-background:transparent
  exolve-grid-spacing: 16 16
  exolve-shaped-cell: 5 20 <polygon points="15.5,-0.5 31.5,15.5 15.5,31.5 -0.5,15.5" stroke="black">
  exolve-grid:
    H[1] .    A[1] .    D[1]
    .    I[1] .    M[1] .
    .    .    S[1] .    .
```

A shaped-cell definition needs to specify x and y coordinates of the baseline
where the cell label should be placed (if that cell is the first cell in a nodir
light), followed by a fillable SVG element specified using HTML (one of circle,
ellipse, path, polygon, polyline, rect, text, textPath, tref, or tspan). The SVG
specs should define the cell shape assuming the cell's top-left corner is at
(0,0). Exolve takes care of rendering the cell shape at every cell identified as
a cell location. Note that in specifying the
SVG element, you have to keep in mind that the base cell has default dimensions
of 31 &times; 31 (which you can override with an `exolve-cell-size` section) and
is preceded by and followed by a 1-pixel-thick grid line that has the background
colour. It is generally convenient to eliminate the grid line in such grids,
using `exolve-option: override-number-GRIDLINE:0`.

To specify which directions a shaped cell is connected in (and contrariwise, to
block all the other directions), you should use the
[`exolve-cell-decorator`](#exolve-cell-decorator) feature. For a detailed
example, see the crossword with hexagonal cells, in
[`test-shaped-cells.html`](test-shaped-cells.html) (it also shows a couple of
other shaped-cell examples).

Please do not include an `id` or `fill` attributes in any shaped-cell element.

Inside the `exolve-grid` section, as seen above, a cell can be marked as
having the shaped-cell numbered `k`, by adding the suffix, `[k]`. Normally,
there would be just one shape (numbered "1"), but one can imagine more
complex tilings with multiple shapes.

You can also change the location of a shaped cell to any arbitrary SVG x,y
location, by adding the coordinates within the square brackets, like this:
`[1,20,30]`. If you place cells like this, then Exolve's computations of the
overall grid extent in pixels is likely to be off. Please use
[`exolve-grid-bounds`](#exolve-grid-bounds) to specify the grid's horizontal
and vertical spans in such cases.

We disallow shaped-cells in 3d-grids and when diagramless cells are present, to
limit code complexity.

## Notes

From the "Notes" menu under the crossword, solvers can jot down clue-specific
notes and overall notes for the crossword. These notes are saved in the local
storage along with the crossword state.

The notes can be copied to the clipboard using the "Copy notes" button. This
copying retains any special formatting (such as bold/italics) that the solver
may have applied to parts of the notes.

Clicking on the "Email notes" button composes an email draft containing the
notes. If the crossword includes contact email addresses (via the
`exolve-email` section) then the draft is addressed to those addresses. The
email is in plain text and does not retain any HTML formatting (because
JavaScript does not permit this, for security reasons). While this
may be good enough for most needs, you can always use the copy-to-clipboard
feature to paste formatted notes into an email.

The notes can include a few features automatically, if desired (each one
can be turned off with a checkbox). These are:

- The solving order of the clues. This may be useful info for setters to
  learn. I also find "how many did I solve in the first pass?" to be a pretty
  good metric of how difficult a crossword is, and that can be inferred from
  the solving order. This is ON by default.
- The solution entered. This is ON by default.
- The time at which the clue was solved. This is OFF by default.

When solving a clue, if you type Ctrl-/ or Cmd-/ (Ctrl-slash), then you are
directly taken to the notes line for that particular clue, where you can edit
the note or just read what you may have written. When in the notes already,
Ctrl-/ or Cmd-/ (or, additionally, the Enter key—a new line can be entered
by using Shift-Enter) will take you back to your last location in the grid
(if any). When no clue is selected, typing Ctrl-/ or Cmd-/ will take you to
the overall notes section.

Similarly, when solving a clue, if you type Ctrl/Cmd-\* (Ctrl-asterisk) then
a \* is added to the front of the clue's notes to mark it as a favourite.
The focus stays on the crossword and does not jump to the notes (unlike
Ctrl/Cmd-/).

Hovering the mouse on a clue's notes shows the clue as a tooltip.

At this time, I have chosen to keep all the notes confined to the Notes
section that appears under the crossword. I think surfacing these notes
in the clue tables and/or in the top clue may make the interface too
cluttered, but I am open to ideas.

## Jotter

Under the crossword, you can see a link to toggle a "Jotter" into view,
which is a scratch-pad in which you can jot down solution ideas or memos
to yourself. You can also try out anagrams of the text in the Jotter, by
clicking on the label that invites you to "click here to shuffle". If you
have highlighted some text within the jotter, then only that selected
part will get shuffled.

The Jotter also let you test anagram candidates by providing a simple
mechanism to "subtract" a phrase from another phrase. This feature is
activated when you enter something like this into the scratch-pad:
```
Astronomers - moon starers =
```
After subtracting the letters in `moon starers` from `Astronomers`
(case-insensitively, and taking occurrence counts into account),
nothing is left, and the scratch-pad will get cleared.

If the anagram is not perfect, then the left-over letter sequence
will be shown in the scratch-pad. For example,
```
starting - strength =
```
will get replaced by
```
ai - eh
```

## Zooming individual sections

When presenting a crossword on a screen (e.g., for streaming), it might be
useful to make certain sections bigger (such as the current clue shown above
the grid) or smaller. This can be done via a zooms control in the `Exolve`
section (`Appearance:` subsection) under the grid. For the following elements,
the `font-size` values (in ems) can be increased or decreased in steps of
0.1 (or reset back to its default shown below). All of these zoom settings are
"sticky" (see [`Sticky settings`](#sticky-settings)).

  |**Element**|**EMs**|
  |--------------|------------|
  | clue         | 1.0        |
  | curr-clue    | 1.0        |
  | explanations | 1.0        |
  | preamble     | 1.0        |
  | setter       | 1.0        |
  | title        | 1.5        |
  | phone-title  | 1.1        |

## Completion event

The software fires a custom JavaScript event (with type `exolve`) under the
following conditions:
- The state changes from "not fully filled" to "fully filled" OR
- The state continues to be "fully filled" but the crossword contains
  solutions and the status of "Are all entries correct?" changes (from
  true to false or vice versa).

The `detail` object in the custom event has the following fields set:
```
  id: The puzzle id.
  title: The puzzle title.
  setter: The puzzle setter.
  toFill: The number of cells to be filled.
  filled: The number of cells filled.
  knownCorrect: true/false.
  knownIncorrect: true/false.
```
The `knownCorrect` and `knownIncorrect` fields are both always `false` if
the puzzle does not contain solutions.

The event is fired on the outermost div of the puzzle (that has class
`xlv-frame`) and it bubbles up.

You can see [`test-completion-notice.html`](test-completion-notice.html) for an
example of how to use this event.

## Saving state

The software automatically saves state. It does so in the browser's local
storage. Users can also copy and share a URL that saves the state after the #
(if requested through provideStateUrl=true in the constructor). The state uses
the puzzle id specified in the [`exolve-id`](#exolve-id) section (or the id
automatically created, if that section is not there) as the key. Note that
sharing state via a URL is _not_ available in Exolve Player (as it is a generic
player that is not tied to a secific crossword, so a URL that has just the
current solving state captured is not sufficient for sharing).

Please note that a variety of factors control access to and size limits of
local storage. Especially when embedding Exolve puzzles in cross-site iframes,
state saving may not work.

Older versions of Exolve used to save state in a cookie. When loading a puzzle,
the state is restored in the following preferential order, if possible:
(1) from local storage, (2) from cookie, (3) from URL. If there is state in the
URL as well as in the local storage, then the user is prompted to ask whether
they want to override the local storage set with the state in the URL.

Clicking on the `Exolve` menu under the crossword grid makes a "Manage local
storage" button visible. If you have saved a *lot* of puzzle states, then
it's possible that you may fill up the local storage in the browser (you'll get
a warning thereafter when state-saving fails for the first time after opening a
puzzle). You can then choose to free up local storage by deleting the states of
old puzzles, after clicking on this button.

## Sticky settings
Some of the settings are "sticky"—they persist across page reloads and across
loading different crosswords from the same site. These are:

- Printing settings:
  - Page size
  - Orientation
  - Margins
  - Inksaver mode
- Element zooming CSS vars (all are in "ems", zooming relative to parent):
  - `--font-size-clue`
  - `--font-size-curr-clue`
  - `--font-size-explanations`
  - `--font-size-preamble`
  - `--font-size-setter`
  - `--font-size-title`
  - `--font-size-phone-title`

Printing settings are persisted only after the print button is clicked (i.e.,
if you just change the page size from the print settings panel but don't
actually print, then that choice will not stick).

Sticky settings are not restored/saved for "temporary" puzzles (created with
`notTemp = true` in the constructor).

## Serving and sharing

I want to maintain a released version in the simple state of a single,
self-contained HTML file containing all the CSS and all the JavaScript it needs.
Vanilla JavaScript, nothing to import, no scripts to run, absolutely zero
dependencies. This is the [exolve.html](exolve.html) file.

If you have just one or two puzzles that you want to render, and/or you do not
have much experience with HTML, then just make a copy of
[exolve.html](exolve.html) (renaming it to whatever you want) and modify it
between the `exolve-begin` and `exolve-end` lines. You can serve the resulting
file from your website (no other files are needed as dependencies). You can
also share the file as an email attachment. Recipients would need to download
the file and open it in their browser. This file would continue to work even
when the solver is offline.

If you are serving multiple puzzles from your website, it may be better to
use [exolve-m.css](exolve-m.css) and [exolve-m.js](exolve-m.js), and create one
copy of [exolve-m.html](exolve-m.html) for each puzzle (renaming it suitably
and then editing it between the exolve-begin and exolve-end lines). This avoids
duplication, and also allows you to update [exolve-m.css](exolve-m.css) and
[exolve-m.js](exolve-m.js) to the latest Exolve version regularly, without
having to edit all the .html puzzle files.

A variant of the above approach is to just use
[exolve-m-simple.html](exolve-m-simple.html) instead of
[exolve-m.html](exolve-m.html). In this case, you do not have to host
[exolve-m.js](exolve-m.js) and [exolve-m.css](exolve-m.css) at all, as they are
pulled in from a GitHub-hosted website that I maintain.

If you just use a blogging platform (such as Blogger), or if you just
want to add crossword puzzles to web pages (that may have other content and may
be using other scripts/CSS), you also have the "widget" option, detailed in the
next subsection.

If you have your crossword available as a .puz or .ipuz file, you can convert
it to the Exolve format using [`exolve-player.html`](#exolve-player.html). Or, you
can serve it using [`Exolve Embedder`](#exolve-embedder).

### Exost

In late 2025, I set up a free, no-strings-attached crossword hosting
service called [Exost](https://xlufz.ratnakar.org/exost.html). You can upload
crosswords to it from its own site, or from Exolve Player, or from Exet.
On that site, you can use exolve, puz, or ipuz formats. From Exolve Player
and from Exet, you can upload the current crossword to Exost. From
Exolve Player, you have the additional ability to start from just the text
of the clues. From Exet, you have an additional option of uploading a
crossword without its solutions. This can be useful if you want to first
put up a crossword without solutions and then perhaps after some time
replace it with a version that does provide solutions.

### Exolve widget

A simple serving option is to embed an "Exolve widget" in your
blog or website. You can use the following HTML snippet anywhere within the
HTML of your website/blog-post (replace the puzzle specs between exolve-begin
and exolve-end with your own puzzle).

```
  <link rel="stylesheet" type="text/css" href="https://viresh-ratnakar.github.io/exolve-m.css"/>
  <script src="https://viresh-ratnakar.github.io/exolve-m.js"></script>

  <div id="exolve"></div>
  <script>
    createExolve(`
    ======REPLACE WITH YOUR PUZZLE BELOW======

    exolve-begin
      exolve-id: some-unique-id-for-this-puzzle
      exolve-title: Quick 3x3 (replace with puzzle title)
      exolve-setter: Gussalufz (replace with setter's pseudonym)
      exolve-copyright: 2020 Copyright Holder(s) (delete or replace)
      exolve-width: 3
      exolve-height: 3
      exolve-grid:
        000
        0.0
        000
      exolve-across:
        1 Running with placement, essentially, for single (3)
        3 Oddly fluent and entertaining (3)
      exolve-down:
        1 Retreating thief forgot to hide bananas (3)
        2 One suffering for a long time (3)
    exolve-end

    ======REPLACE WITH YOUR PUZZLE ABOVE======
    `);
  </script>
```

If you are embedding more than one puzzle widget in a page, you do not have to
duplicate the first two lines (that just load the CSS and JavaScript). Please
note that some blogging platforms (such as WordPress) do not let you use
JavaScript in their basic, free plans. Exolve widgets like the above work fine
in Blogger though.

The widget options should work across devices and browsers (bug reports are
welcome!).

### Note for WordPress and some other blogs
AFAIK, the free version of WordPress does not let you use JavaScript. If you are
using the paid version, embedding should work. The current clue shown above the
crossword is a "sticky" HTML element: it will remain visible as you scroll,
until you have scrolled past the crossword grid (this is useful on small
devices). However, on WordPress, the stickiness does not work, but can be restored
with this little change:
```
  <link rel="stylesheet" type="text/css" href="https://viresh-ratnakar.github.io/exolve-m.css"/>
  <script src="https://viresh-ratnakar.github.io/exolve-m.js"></script>

  <div id="exolve"></div>
  <script>
    crossword = createExolve(`
    ======REPLACE WITH YOUR PUZZLE BELOW======

    exolve-begin
      ...
    exolve-end

    ======REPLACE WITH YOUR PUZZLE ABOVE======
    `);

    /**
     * Make the top-clue stickiness work by killing any "overflow" that is not
     * visible among ancestor elements.
     */
    let parent = crossword.frame.parentElement;
    while (parent) {
      const hasOverflow = getComputedStyle(parent).overflow;
      if (hasOverflow !== 'visible') {
        parent.style.overflow = 'visible';
      }
      parent = parent.parentElement;
    }
  </script>
```
For the curious: the "position: sticky" CSS style does not work if any ancestor
element has "overflow: X" set with X being something other than "visible". For
some reason, WordPress blog entries are wrapped in an element with
"overflow: hidden".

### Exolve Embedder
The file [`exolve-embedder.html`](exolve-embedder.html) can be used to directly
serve .puz and .ipuz files.

Let's say you have file named my-puzzle.puz that you are serving from the same
directory as this exolve-embedder.html file. Then, this is the URL for the
interactive crossword:

```
  exolve-embedder.html?crossword=my-puzzle.puz
```

You can wrap this inside an iframe tag, to embed a crossword in any web page:

```
  <iframe height="780px" width="100%" allowfullscreen="true"
      style="border:none; width: 100% !important; position: static;display: block !important; margin: 0 !important;"
      src="exolve-embedder.html?crossword=my-puzzle.puz">
  </iframe>
```

Any other URL parameters get appended to the Exolve specs. "key=value" becomes the line:

```
  exolve-key: value
```  

For example, you can override the color used in the buttons, as well as the
font used in the clues, like this:

```
   exolve-embedder.html?crossword=my-puzzle.puz&option=color-button:blue font-family:monospace
```

Every URL parameter value is first decoded (using `decodeURIComponent()`), including
the value of the `crossword` parameter.

## Customizations
Beyond changing colours and button texts (which can be done through
exolve-option and exolve-relabel), setters can customize their grids to add
special effects, etc. by directly making changes to the Exolve code. However,
this may get hard to maintain over time, as Exolve goes through new versions.

The recommended way to customize is to load separate, additional JavaScript
and/or CSS files. Exolve provides a JavaScript hook to do any custom
initialization and/or to modify the HTML using JavaScript. If the setter has
defined a function called `customizeExolve(p)`, then it gets called by
`createExolve(...)` after Exolve has finished with its own set-up, with the puzzle
object passed as p. For example, the following code, if added within the
&lt;script&gt; tag or loaded from a script file, will customize the HTML by
inserting the italicized red text *Whew!* after the puzzle (that is created
by calling `createExolve(...)`.
```
  function customizeExolve(p) {
    p.frame.insertAdjacentHTML(
        'beforeend', '<span style="color:red;font-style:italic">Whew!</span>')
  }
```

Here is an example of customizing by adding a function that is called when
any letter is entered into the grid. Here, we call `checkCurr()` from this
function if the current entry is full, never letting the solver enter a full
incorrect entry,
```
  function customizeExolve(puz) {
    puz.afterInput = function(evt) {
      let allEntered = (this.activeCells.length > 0);
      for (let cell of this.activeCells) {
        const row = cell[0];
        const col = cell[1];
        const letter = this.grid[row][col].currLetter;
        if (letter < 'A' || letter > 'Z') {
          allEntered = false;
          break;
        }
      }
      if (allEntered) {
        this.checkCurr();
      }
    }
    puz.gridInput.addEventListener('input', puz.afterInput.bind(puz));
  }
```

It will be easier to keep your files synced up to the latest Exolve version
by using `customizeExolve()` for customizations, instead of editing the
HTML or JavaScript directly. You can examine the JavaScript/CSS code to see all
the members of the Exolve object (passed as the parameter p above) and all the
HTML class names and IDs.

The `Exolve()` constructor can also be used to pass a custom customization
function as a parameter (named `customizer`).

I try to make sure that all Exolve JavaScript/CSS changes are backwards
compatible (so, for example, I do not change element IDs in the HTML) so that
any customizations you do will continue to work. With v0.84, there *were*
backwards-incompatible changes made, for good reasons. With v0.84, the number
of JavaScript globals was reduced to just a handful of distinctive ones, and
all HTML IDs and class names were made distinctive by having them use the
"xlv" prefix. I'm hopeful that these v0.84 changes will go a long way towards
making future backwards-incompatible changes unnecessary.

### Customized additional text within cells
NOTE: A more general mechanism than `addCellText()` (with greater flexibility,
control) for adding text to cells is now available via
[`exolve-cell-decorator`](#exolve-cell-decorator) with parameters.

Exolve provides you with a JavaScript API that you can call from
`customizeExolve()` that lets you add arbitrary text within any cell. The
function to call is:
```
addCellText(row, col, text, h=16, w=10, atTop=true, toRight=false);
```
This will add `text` (which should be just raw text, not HTML) with font size
`h px` in a box of size `w px` by `h px` in one of the corners of the cell at
`row`, `col` (which should be a light cell or a diagramless cell). It will also
return an SVG 'text' element that you can style further if needed.
Examples:
```
function customizeExolve(p) {
  p.addCellText(0, 1, '@', 12, 10, true, false)
  let c = p.addCellText(0, 3, '①', 16, 14, true, true)
  c.style.stroke = 'blue'
  c = p.addCellText(1, 0, '*', 18, 10, false, true)
  c = p.addCellText(1, 2, '%', 12, 8, false, false)
}
````

## Placing the puzzle in a specific HTML element

By default, the puzzle content gets created as a new last element in the HTML
Dom. But you can direct it to be placed at different spot by creating an empty
element (typically a DIV) with id="exolve" anywhere in the HTML file. The
puzzle content will then be added inside this element. If you want to place
the puzzle inside a specific element with a different HTML id, you can pass the
id as an argument when creating the puzzle, as in
`createExolve(specs, 'my-elt-id')`. Note that it's possible to have multiple
puzzles on the same web page, created and place in HTML elements with different
ids.

## Reading other formats

### ipuz
You can load the additional script file, `exolve-from-ipuz.js` and call
`exolveFromIpuz(ipuz)` on an object in the
[ipuz format](http://www.ipuz.org/crossword). See the example in
`test-ipuz-solved.html` for an example.

### .puz
You can load the additional script file, `exolve-from-puz.js` and call
`exolveFromPuz(puz)` on the contents of a .puz file (which are in the
[puz format](https://code.google.com/archive/p/puz/wikis/FileFormat.wiki)).

### Plain text of just the clues
You can load the additional script file, `exolve-from-text.js` and call
`exolveFromText(w, h, text)` where `text` has all the clues separated by
line-breaks, with 'Across' and 'Down' as headings for the two clues sections.
This will figure out the matching `w`x`h` blocked grid using cues from clue
numbers and enums. The grid can be easily and uniquely figured out in most
cases (you might have done this when solving a diagramless puzzle) with a few
caveats listed below. Occasionally, multiple grids will match the pattern
implied by the clues, and all are returned for the calling application
to pass on to the user to disambiguate. The prime use-case is that of PDFs (see
the next subsection).

Each clue can be split over multiple lines, but if one of those lines
leads with a number then the parsing code will get confused. Best to pre-process
to have one clue per line.

The plain text can optionally include a title, a byline, a copyright line, and
a preamble, before the 'Across' line that marks the beginning of the clues. The
parsing code for these sections is *very* naive and may make mistakes.

Clue solutions in square brackets (and possibly annotations) can be present
in the text after the clue enums. For example:

```
7 This clue's solution is so-so (2-2) [SO-SO] Wasn't very cryptic, was it?
```

However, this is unlikely to be found for non-Exolve-formatted puzzles. We
support a simple mechanism to augment clue texts with solutions, like this:

```
  Across solution[s][:]
  1 ...
  2 ...
  ...
  Down solution[s][:]
  1 ...
  5 ...
  ...
```

The above format is case-insensitive. It can only appear after the clues.
Similarly, annotations may be supplied in separate sections that look like this:

```
  Across annotation[s][:]
  1 ...
  2 ...
  ...
  Down annotation[s][:]
  1 ...
  5 ...
  ...
```

This section too, has to occur only after the clues. It can appear before or
after the Solutions section.

This "grid inference" functionality is only supported for standard, blocked,
UK-style crossword grids. Here are the constraints under which this works:
- The grid is symmetric
- No light is shorter than 3 letters.
- Enums are provided for all clues. The only exception is child clues
  in linked groups.
- For a linked group of clues, the component lights split the linked
  entry at exactly word-breaks or hyphens. Moreover (to keep the
  algorithm complexity in check), only one extra word-break/hyphen in the
  entry is supported (compared to the number of linked clues).
- There aren't very long strips of consecutive blackened cells.

We first look for the coomon case where every 4x4 area has at least one black
cell. If that fails, then we re-try, without this constraint.

### .pdf
While it is tempting to add support for reading crosswords out of PDFs, it is
very hard to do so without adding package dependencies. For your own use,
you can do it by using external packages for PDFs. However, with the
`exolveFromText()` function, you can simply use the text from a PDF file
(completely ignoring the grid image in the PDF) and create an
interactively playable Exolve crossword. You can grab the text using
select-and-copy in a PDF viewer, or you can use a commandline tool such as
`pdftotext`.

### exolve-player.html
This is a generic web app for loading any crossword file (Exolve/ipuz/puz)
to allow interactive solving. In case of Exolve, of course, if you have
an HTML file already, you do not really need to use `exolve-player.html`.
But, for ipuz/puz/pdf files, this might be a convenient player to use. Once I
find a good OCR solution, I'll also try to enable opening pictures of
crosswords.

For crossword puzzles in PDF files, just copy the text of the crossword
(don't worry about the grid!) and past it into the `Paste text ...` area
in the interface. The software will be able to figure out the grid automatically
in most cases (see details above in).

You can save crosswords in Exolve format (.html) or PUZ format (.puz) from
exolve-player.

You can use your own copy of the player, or you can use [the one that I
have put up on my site](https://viresh-ratnakar.github.io/exolve-player.html).

## On-screen layout

This is a quick summary of layout-related notes (already covered in various
sections above). This summary only applies to on-screen layout (see below
for print layout).

The layout of the crossword depends on the available width. This
description assumes a standard 15x15 grid with Across and Down clues—the
layout may vary a bit if you have oversized grids, or more clues panels
(such as `exolve-nodir` clues).

If the width is enough for three columns, then the layout has the two clues
panels laid out horizontally to the right of the grid. If the width is wide
enough for only one column, then the layout has the clues panels laid out
vertically under the grid.

## Phone display

When we detect that the display is a mobile phone (smaller dimension is no
more than 500 *and* touch events are enabled), then we make a small number of
tweaks to the on-screen layout, to optimize for that use case:

- If the crossword is nearly at the top of the page, then we tweak placements
  of a few elements to keep the grid as far up as possible, leaving space below
  for the on-screen keyboard.
  - The title and setter fields are shown on the same line (unless they are too
    long), the title's font-size is slightly reduced.
  - If there is a preamble, then it is shown below the grid (above the clues
    lists). In that case, a link that says "&Darr;Intro" is shown next to the
    title/setter fields. Clicking on this link will scroll the display to make
    the preamble visible. The text shown in this link can be changed using
    `exolve-relabel` for `preamble-link`.
  - When the current clue overlaps any of title/setter/preamble-link elements,
    then that element is blurred.
- For English crosswords, we suppress the automatic system on-screen keyboard
  and instead show our own on-screen "ExolveKB keyboard" at the bottom that has
  just the letters `A-Z`, a button labelled "&times;" to close the keyboard, and
  a button labelled "&#x232B;" for backspace. This keyboard takes up less space
  than the automatic keyboard and also avoids some complications with the sticky
  display of the current clue above the grid). The colour-scheme of this
  keyboard can be tweaked using `exolve-option: colour-phone-kb-...:...`.
  - The on-screen keyboard is not used if there are special characters allowed
    or if there are rebus cells.
  - If there are multiple crosswords on the same web page that are all eligible
    to use ExolveKB, then its colour-scheme is taken from the very first
    crossword.
  - The on-screen keyboard has its own Help button. It also lets you bring up
    an extra row of buttons (arrows, enter, space, "\*", "\_", "|", and
    "Notes") by clicking on a "More" button.

Before printing, these phone-specific tweaks are undone (and restored after
printing). Note that on phones, "portrait" mode works best (there's no easy
cross-platform way to lock into portrait mode from a browser, so we do not do
that).

If the on-screen keyboard is visible and the user shifts focus to some other
input element (such as a form input outside the crossword grid) then the
automatic keyboard is hidden away (until the user clicks again on a light
cell in the grid).

## Printing

You can print web pages containing Exolve crosswords using the browser's "Print"
command (Ctrl/Cmd-p) or by using the "Print" link shown under the grid
(this latter way of printing opens up a panel that provides some additional
settings: see below). The current state of the crossword gets printed. If you
want to print the blank grid after you've already filled some entries, or if
you want to print the "fully revealed" grid (if available), then you can
re-open the crossword in an incognito window, get it to the state you desire to
print, and then print.

You can create PDF files for your crosswords by "printing to file" in most
browsers.

You can pick the page size (such as 'Letter' or 'A4': defaults to one of these
two, using a timezone-based heuristic), the margins, and the page orientation
(portrait or landscape) in the printing settings section.  As of May 2022,
you still need to pick the same page size in the printer's settings that open
up when you print, if you use a paper size that's not the current choice in the
printer's settings.

The printed puzzle is laid out in a newspaper-like multi-column layout.
If not all the puzzle entries have been filled in, then the printing is done in
three columns in portrait mode, with the grid occupying two columns. This makes
the grid a bit larger and easier for writing into.

If all the puzzle entries have been filled in, then the printing is done in
two columns in portrait mode, with the grid occupying the first column (which
makes it slightly smaller than in the three-column portrait layout for
incomplete puzzles). If the puzzle provides annotations and/or explanations that
get revealed, then this two-column layout is especially useful to limit the
printed size.

In landscape mode, not-fully-filled puzzles are printed in two columns, and
filled puzzles are printed in three columns (with the grid occupuing two of
the three columns).

The columnization defaults described above can be overridden with `Columns`
settings. You can choose 2 or 3 columns; and for 3 columns, you can choose
whether the grid should span 1 or 2 columns.

The font size can be specified from the print settings section. The default
setting is `Auto`, which makes the software use the largest font size that will
make the puzzle fit in one page (this takes slightly longer, as we iterate
to find the best font size before committing to it). Note that this calculation
only uses the crossword element, not anything outside it, so if you're using
th "Print page" option (i.e., not "Print crossword"), you might need to
manually choose a smaller font size if the automatically chosen one leads to
a page split because of elements outside the crossword.

Please note that a specific font size picked, such as "18px", may not be the
actual printed size exactly (because of scaling). However, in general, you can
increase/decrease the font size setting and the printed size will
increase/decrease accordingly.

*As of September 2023, at least in Chrome, printing has become buggy when the
puzzle spills over to a second page, if you manually pick a large font size.
Please reduce font-size (or revert to the `auto` setting) if that happens, to
try to fit the puzzle into a single page.*

Before printing, any highlighting of the currently active clue is removed,
and it is restored after printing.

If it does not make sense for some chunks of text or some HTML elements to be
printed (for example, some instructions that only make sense in interactive
mode), you can enclose them in an HTML element (such as a `DIV` or a `SPAN`)
that has the class `xlv-dont-print`. Similarly, if there some text or some
HTML element that you want to be shown *only* in the printed version, then
you can add the class `xlv-only-print` to it.

### Additional settings for printing

Clicking on the "Print" link (that's shown under the grid) toggles a panel
with various settings for printing or creating PDFS. These include:

- Page margins, when specified, should be in inches. You can specify up to
  four numbers, for the top/right/bottom/left margins, respectively. Missing
  values will be copied from their symmetric counterparts, and if that's
  missing too, then from the last available value.
- You can choose to print just the grid or just the clues (instead of the
  default, grid as well as clues). Nuance: in the "only clues" mode, we
  just use two columns in the 'Auto' columns setting (not three, even if the
  crossword is unsolved). Further, we do not balance the heights of clue lists,
  splitting columns just before the Down clues start.
- You can selectively exclude any of these from printing: title, setter,
  preamble, explanations, copyright, questions. These exclusion settings are
  ignored when printing in wysiwyg mode.
- Inksaver. Set this option to print using a chequered pattern instead of a
  complete fill as the background colour for blocks.
- Anno printing mode: this is a menu that controls the verbosity of
  printed annotations. See
  [`Printing concise annotations`](#printing-concise-annotations) below.
- Include QR code. Use this option to include a QR code. The QR code will
  use the URL of the current web page, but you can override that, and you
  can also override the call to action, which defaults to "Solve online".
  The QR code is printed to the bottom-right of the puzzle or the bottom-left.

Additionally, from this panel, you have four buttons for printing:

- You can click on a button labelled "Print crossword". This will print *only*
  the crossword. This is useful if the crossword is embedded with some
  background or other content around it. You can also print just the crossword
  using the shortcut Ctrl/Cmd-b after clicking on any light cell in the crossword
  grid.
- You can click on a button labelled "Print crossword as HTML". This opens a
  modal panel containing non-interactive, print-rendered HTML of the crossword
  (respecting all printing options such as page size, auto font-size, scope,
  inksaver, and anno printing mode) that you can select, copy, and paste into
  docs, emails, etc. Pressing `Ctrl+A` (or `Cmd+A` on macOS) while the modal is
  open selects only the print-formatted crossword (not the underlying page), and
  the grid is rendered as a high-DPI PNG image so that it copies and pastes
  cleanly into rich-text editors and emails. Click outside the panel, press the
  `Escape` key, or click the close button (`×`) to dismiss it.
- You can click on a button labelled "Print page". This will print the whole
  page, just like what you'll get from the browser's "print" function (which
  can be invoked with a Ctrl/Cmd-p).
- If you want to print the whole page *without reformatting the crossword*
  (if Exolve's reformatting plays havoc, overlapping with the surrounding
  content, for example), then you can click on "Print wysiwyg". Note that this
  completely ignores any other Exolve print settings such as font-size.

### Printing concise annotations
When printing clues that have been revealed, you can control the verbosity.
This is useful because many publications expect a solution submission with
concise annotations only. Consider the following clue:

```
28 Replace bottles containing ~{questionable medicine}~ (7) Hidden answer {... containing}: (-re)PLACE BO(-ttles).
```

The following table shows the various levels of printing verbosity:

| Anno printing mode               | Printed clue |
|----------------------------------|--------------|
| Clue + solution + anno (default) | 28 Replace bottles containing <b><u>questionable medicine</u></b> (7) PLACEBO. Hidden answer {... containing}: (-re)PLACE BO(-ttles). |
| Solution + anno + def | 28 PLACEBO. Hidden answer {... containing}: (-re)PLACE BO(-ttles). <b><u>questionable medicine</u></b>. |
| Solution + anno | 28 PLACEBO. Hidden answer {... containing}: (-re)PLACE BO(-ttles). |
| Solution + concise anno + def | 28 PLACEBO. Hidden answer: (-re)PLACE BO(-ttles). <b><u>questionable medicine</u></b>. |
| Solution + concise anno | 28 PLACEBO. Hidden answer: (-re)PLACE BO(-ttles). |
| Concise anno | 28 Hidden answer: (-re)PLACE BO(-ttles). |

Note that concise versions of annotations are created by removing any details
wrapped within curly braces `{...}`.

### Sticky printing settings
A few of the printing settings (such as page size) are "sticky"—they persist
across page reloads and across loading different crosswords from the same site.
See [`Sticky settings`](#sticky-settings) for the full list.

### Printing layout algorithm details

In preparation for printing, Exolve lays out the crossword part of the page
(which is usually the whole page) using a width of 992 pixels (488 + 16 in
2-columns format, and 320 + 16 + 320 + 16 + 320 in 3-column format) with 0
margin. It then balances the clues across the 3 or 2 columns, so that the
bottom edge is even.

If printing only the crossword, all other page content is temporarily moved
inside a DIV that is not displayed, whereas the top frame DIV of the Exolve
crossword is moved to the beginning of `document.body`.

After printing, Exolve reverts the page rendering to its original state.

### Browser-specific printing peculiarities

Brwosers have their own printing layout algorithms that sometimes do not behave
as expected by Exolve's printing layout algorithm. Here are some known issues as
of September, 2023.

- Printing settings in Firefox seem especially complex. If the printed area
  overflows with Firefox, try toggling to set the Firefox print setting
  "Fit to page width" instead of "Scale [100]."

### Saving just the grid image to a PNG or SVG file

At the bottom of the "Print" panel, there is a "Print grid to image file:"
control that lets you save just the grid image as a `.png` (default) or `.svg`
file using the format dropdown next to the file name.

The grid is saved along with the letters already entered (if any), to a file
named `exolve-grid.png` (or `exolve-grid.svg`). You can also edit the file
name.

Note that if there is a current clue, it will get highlighted in the
saved image. You can avoid that by first de-selecting it (by clicking
on a dark cell or on the title).

## Webifi

Webifi is an "interactive-fictionesque" interface to crosswords. It adds a
chat interface through which you can explore and solve the crossword using simple
text commands (and get some solving assistance too!).

Webifi can be used as an entertaining addition to the standard graphical
interface. Webifi supports audio output too. Using audio output and voice
input, Webifi can be used to solve a crossword even when you have limited
access to the device screen (such as while you are out on a walk or a run).
I hope to develop Webifi into something that can also enable sight-challenged
people to enjoy solving crosswords. The state of voice-input in a web app
is quite flawed and quirky, unfortunately, as of May 2022. One hopes that
it will only get better, enabling an excellent crossword-solving experience
through Webifi.

A Webifi link is placed under the crossword under these two scenarios:
- The webifi script files are included through script tags in the crossword
  file.
- `exolve-option: webifi` is used.
Webifi is also enabled and directly started if `webifi` is passed as a URL
parameter. Note that in the `exolve-option: webifi` case and in the URL
parameter case, it is not necessary to add script tags to load the webifi
scripts, as they will automatically loaded if not already present.

If you are using my serving copy of Exolve (i.e.,
[`viresh-ratnakar.github.io/exolve-m.js`](https://viresh-ratnakar.github.io/exolve-m.js)),
then all the script files etc. needed for Webifi will automatically be found
as needed.

You can find out how to serve your own copies of Webifi scripts, as well as
other Webifi details in the [Webifi user
guide](https://github.com/viresh-ratnakar/webifi/blob/master/README.md).

I have enabled Webifi for almost all of my own crosswords at
[gussalufz.com](https://viresh-ratnakar.github.io). In addition, any
crossword that you open with [`exolve-player`](https://viresh-ratnakar.github.io/exolve-player.html)
will have Webifi enabled (you will see a `Webifi` link under the crossword).
Please feel free to play with it and offer feedback.

## API

The Exolve code creates only the following names at global scope:

- `Exolve`
- `exolvePuzzles`
- `createExolve`
- `createPuzzle` (deprecated).

The most generic way to create a puzzle is with `new Exolve(...)`.

- The `createExolve()` function is a covenient wrapper.
- The `createExolve()` function looks for and calls the function
  `customizeExolve()` if it exists (passing it the created puzzle).
- The `createPuzzle()` function is similar to `createExolve()`, and
  is deprecated (as the name may conflict with some other code).
- All HTML ids/class names begin with `xlv`.

```
/**
 * This is the global object in which *all* Exolve puzzles rendered on a single
 * web page are stored as properties, with the puzzle IDs being the keys.
 */
var exolvePuzzles;

/**
 * Constructor to create an Exolve puzzle.
 *
 * puzzleSpec is a string that contains the puzzle specs in the Exolve plain
 *     text format.
 * containerId is the optional HTML id of the container element in which you
 *     want to create this puzzle. If empty, the puzzle is created inside
 *     the element with id "exolve" if it exists (and its id is changed to
 *     exolve<N> in that case, where <N> is the index of this puzzle among
 *     all the pages on the page). If containerId is empty and there is no
 *     element with id "exolve", the puzzle is created at the end of the
 *     web page.
 * customized is an optional function that will get called after the puzzle
 *     is set up. The Exolve object will be passed to the function.
 * provideStateUrl should be set to true if you also want to provide a URL
 *     that includes the current state and can be bookmarked or shared. Note
 *     that the puzzle state is always attempted to be saved in local storage.
 * visTop should be set to the height of any sticky/fixed position elements
 *     at the top of the page (normally just 0).
 * maxDim If non-zero, use this as the suggested max size of the container
 *    in px.
 * notTemp If false, state is not saved in local storage and some event
 *    listeners are not created and webifi is not loaded. Useful for creating
 *    temporary/preview puzzles. Note that if you create a normal (notTemp=true)
 *    puzzle and your web page is going to destroy it for some reason during
 *    its normal course (ExolvePlayer does this, for example), then you should
 *    call destroy() on the puzzle object before removing all references to it.
 *    This will remove listeners for 'resize' and printing events, for example.
 */
function Exolve(puzzleText,
                containerId="",
                customizer=null,
                provideStateUrl=true,
                visTop=0,
                maxDim=0,
                notTemp=true) {...}

/**
 * createExolve(puzzleText) is just a convenient wrapper that looks for
 *     the customizeExolve() function.
 * See documentation of parameters above the Exolve constructor definition.
 */
function createExolve(puzzleText, containerId="",
                      provideStateUrl=true, visTop=0, maxDim=0) {
  const customizer = (typeof customizeExolve === 'function') ?
      customizeExolve : null;
  const p = new Exolve(puzzleText, containerId, customizer,
                       provideStateUrl, visTop, maxDim);
  return p;
}

/*
 * The global variable "puzzleText" should have been set to the puzzle specs.
 * inIframe can be set to true if the puzzle is embedded in an iframe, which
 *     will then set provideStateUrl to false.
 * @deprecated use createExolve().
 */
function createPuzzle(inIframe=false) {
  return createExolve(puzzleText, "", !inIframe);
}
```

## Frequently Asked Questions

**We are an established newspaper. Our readers have complained in various ways
about our online interactive crossword. Can we use your code?**

See below (same answer).

**We are a small newsletter and we occasionally feature a crossword. Our
readers have asked for an online interactive solver. Can we use your code?**

Yes. The software is free, and is released under the rather permissive MIT
License.

**Is there a user community group where I can ask questions or propose and
discuss ideas?**

Yes. ["Exolve-Exet-Etc"](https://groups.google.com/g/exolve-exet-etc).

