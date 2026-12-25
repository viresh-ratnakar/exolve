/*
 * Shared test runner hook for Exolve's test-*.html pages.
 *
 * When a test-*.html page is opened normally (without ?autorun), this script
 * is a complete no-op.
 *
 * When loaded with ?autorun (for example inside an iframe from
 * exolve-test-all.html, over either file:// or http://):
 *   1. Synchronously (before exolve-m.js runs) installs an in-memory
 *      localStorage shim, captures errors/rejections/console.error/assert,
 *      and stubs alert/confirm/prompt.
 *   2. On window load, runs generic Exolve checks + page-specific checks.
 *   3. If running in an iframe, posts results to window.parent via postMessage.
 *      Otherwise, renders a compact result banner at the top of the page.
 */
(function() {
  const params = new URLSearchParams(window.location.search);
  if (!params.has('autorun')) {
    return;
  }

  // 1. In-memory localStorage so real saved puzzle states are untouched.
  const store = Object.create(null);
  const memStorage = {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[String(k)] = String(v); },
    removeItem(k) { delete store[k]; },
    clear() { for (const k in store) delete store[k]; },
    key(i) { return Object.keys(store)[i] || null; },
    get length() { return Object.keys(store).length; },
  };
  try {
    Object.defineProperty(window, 'localStorage', { value: memStorage, configurable: true });
  } catch (e) {}

  // 2. Capture runtime/console errors and stub modal dialogs.
  const log = window.__xlvTestLog = {
    errors: [],
    alerts: [],
    confirms: [],
  };
  window.addEventListener('error', function(e) {
    log.errors.push('window.error: ' + (e.message || e.error || e));
  });
  window.addEventListener('unhandledrejection', function(e) {
    log.errors.push('unhandledrejection: ' + (e.reason || e));
  });
  const origErr = console.error;
  console.error = function() {
    log.errors.push('console.error: ' + Array.from(arguments).join(' '));
    return origErr.apply(console, arguments);
  };
  const origAssert = console.assert;
  console.assert = function(cond) {
    if (!cond) {
      log.errors.push('console.assert failed: ' + Array.from(arguments).slice(1).join(' '));
    }
    return origAssert.apply(console, arguments);
  };
  window.alert = function(msg) { log.alerts.push(String(msg)); };
  window.confirm = function(msg) { log.confirms.push(String(msg)); return true; };
  window.prompt = function() { return ''; };

  // Page-specific metadata and extra assertions, keyed by filename.
  const PAGE_CONFIG = {
    'test-basic-solved.html': { extra: checkPrintAnnoModes },
    'test-gussalufz-12-2019.html': { extra: checkPrintAnnoModes },
    'test-3d.html': { extra: checkMultiLayer },
    'test-3d-small.html': { extra: checkMultiLayer },
    'test-3d-snake.html': { extra: check3dSnake },
    'test-4d-solved.html': { extra: checkNodirClues },
    'test-alternatives.html': { extra: checkAlternatives },
    'test-completion-notice.html': { expectedPuzzles: 2, extra: checkCompletionNotice },
    'test-diagramless-solved.html': { extra: checkDiagramless },
    'test-diagramless-unsolved.html': { extra: checkDiagramless },
    'test-diagramless-bars-solved.html': { extra: checkDiagramless },
    'test-diagramless-bars-unsolved.html': { extra: checkDiagramless },
    'test-ninas-colours.html': { extra: checkNinas },
    'test-no-clues.html': { allowNoClues: true },
    'test-oblongs.html': { expectedPuzzles: 2 },
    'test-partial-solved.html': { partialSolutions: true },
    'test-questions.html': { extra: checkQuestions },
    'test-rebus.html': { extra: checkRebus },
    'test-shaped-cells.html': { expectedPuzzles: 3 },
    'test-skipped-numbers.html': { expectedPuzzles: 2 },
    'test-two-puzzles.html': { expectedPuzzles: 2 },
    'test-warnings.html': { expectWarnings: true },
  };

  function getPuzzles() {
    const out = [];
    if (typeof exolvePuzzles === 'undefined' || !exolvePuzzles) return out;
    for (const id in exolvePuzzles) {
      const p = exolvePuzzles[id];
      if (p && typeof p === 'object' && p.id && p.grid) {
        out.push(p);
      }
    }
    return out;
  }

  function hasAnyGridSolutions(p) {
    for (let r = 0; r < p.gridHeight; r++) {
      for (let c = 0; c < p.gridWidth; c++) {
        const cell = p.grid[r][c];
        if ((cell.isLight || cell.isDgmless) &&
            cell.solution && cell.solution != '0' && cell.solution != '1') {
          return true;
        }
      }
    }
    return false;
  }

  function findEditableCell(p) {
    for (let r = 0; r < p.gridHeight; r++) {
      for (let c = 0; c < p.gridWidth; c++) {
        const cell = p.grid[r][c];
        if ((cell.isLight || cell.isDgmless) && !cell.prefill) {
          return [r, c, cell];
        }
      }
    }
    return null;
  }

  function pickValidChar(p, cell) {
    const candidates = [];
    if (cell && cell.solution && cell.solution != '0' && cell.solution != '1') {
      const sol = p.stateToDisplayChar ? p.stateToDisplayChar(cell.solution) : cell.solution;
      if (sol && sol.length <= (p.langMaxCharCodes || 1)) {
        candidates.push(sol);
      }
    }
    candidates.push('A', 'B', '1', '2', 'А', 'Б', 'Å', 'क');
    for (const ch of candidates) {
      if (p.isValidDisplayChar(ch)) return ch;
    }
    return null;
  }

  function pickWrongChar(p, cell) {
    const sol = cell.solution;
    const candidates = ['Z', 'Q', 'X', '9', '8', 'Я', 'Ö', 'ख', 'A', '1'];
    for (const ch of candidates) {
      if (p.isValidDisplayChar(ch) && ch != sol &&
          (!p.displayToStateChar || p.displayToStateChar(ch) != sol)) {
        return ch;
      }
    }
    return null;
  }

  function runGenericChecks(puzzles, cfg, rec) {
    const expected = cfg.expectedPuzzles || 1;
    rec.check(puzzles.length == expected,
      `expected ${expected} puzzle(s) in exolvePuzzles, got ${puzzles.length}`);
    rec.check(log.errors.length == 0,
      `errors during load: ${log.errors.join('; ')}`);

    for (let idx = 0; idx < puzzles.length; idx++) {
      const p = puzzles[idx];
      const tag = puzzles.length > 1 ? `[#${idx + 1} ${p.id}] ` : '';

      // 1. Error & warning divs
      const errText = p.errors ? p.errors.innerText.trim() : '';
      rec.check(errText.length == 0, `${tag}unexpected .xlv-errors: ${errText}`);
      const warnEl = document.getElementById(p.prefix + '-warnings');
      const warnText = warnEl ? warnEl.innerText.trim() : '';
      if (cfg.expectWarnings) {
        rec.check(warnText.length > 0, `${tag}expected warning in .xlv-warnings`);
      } else if (warnText.length > 0) {
        rec.info(`${tag}.xlv-warnings: ${warnText}`);
      }

      // 2. Grid and SVG
      rec.check(p.gridWidth > 0 && p.gridHeight > 0,
        `${tag}valid grid dimensions (${p.gridWidth}x${p.gridHeight})`);
      const rect = p.svg ? p.svg.getBoundingClientRect() : null;
      rec.check(rect && rect.width > 0 && rect.height > 0,
        `${tag}SVG rendered with non-zero size`);

      // 3. Clues & navigation
      const clueCount = p.allClueIndices ? p.allClueIndices.length : 0;
      if (!cfg.allowNoClues && !p.ignoreUnclued) {
        rec.check(clueCount > 0, `${tag}has clues (got ${clueCount})`);
      }
      const editable = findEditableCell(p);
      if (editable) {
        const [r, c, cell] = editable;
        p.activateCell(r, c);
        rec.check(p.currRow == r && p.currCol == c,
          `${tag}activateCell(${r},${c}) sets active cell`);
        if (clueCount > 0) {
          p.handleKeyUpInner('ArrowRight');
          p.handleKeyUpInner('Tab');
        }

        // 4. Typing, save/restore, clear
        p.activateCell(r, c);
        const ch = pickValidChar(p, cell);
        if (ch) {
          const beforeFilled = p.numCellsFilled;
          p.gridInput.value = ch;
          p.handleGridInput();
          rec.check(cell.currLetter != '0',
            `${tag}typing '${ch}' at (${r},${c}) updates currLetter`);
          rec.check(p.numCellsFilled >= beforeFilled,
            `${tag}numCellsFilled updated after typing`);

          const savedLetter = cell.currLetter;
          p.setCellLetter(cell, '0');
          p.restoreState();
          rec.check(cell.currLetter == savedLetter,
            `${tag}restoreState() restores saved letter '${savedLetter}'`);

          p.clearAll(false);
          rec.check(cell.currLetter == '0',
            `${tag}clearAll(false) clears entered cell`);
        }
      }

      // 5. Reveal / check / clear for puzzles with solutions
      const hasGridSols = hasAnyGridSolutions(p);
      if (hasGridSols) {
        p.revealAll(false);
        rec.check(p.numCellsFilled > 0, `${tag}revealAll(false) fills cells`);
        if (!p.hasUnsolvedCells && !cfg.partialSolutions) {
          const allOk = p.checkAll(false, false);
          rec.check(allOk === true, `${tag}checkAll() passes after revealAll()`);
        }
        if (editable && !p.hasRebusCells && !p.hasDgmlessCells &&
            editable[2].solution && editable[2].solution != '0' && editable[2].solution != '1') {
          const [r, c, cell] = editable;
          const wrong = pickWrongChar(p, cell);
          if (wrong) {
            p.setCellLetter(cell, wrong);
            const okAfterWrong = p.checkAll(false, true);
            rec.check(okAfterWrong === false,
              `${tag}checkAll() detects wrong letter '${wrong}' at (${r},${c})`);
            rec.check(cell.currLetter == '0',
              `${tag}checkAll(false, true) erases wrong letter`);
          }
        }
        p.clearAll(false);
      }

      // 6. Ninas toggle
      if (p.ninas && p.ninas.length > 0) {
        const before = p.showingNinas;
        p.toggleNinas();
        rec.check(p.showingNinas != before, `${tag}toggleNinas() toggles state`);
        p.toggleNinas();
        rec.check(p.showingNinas == before, `${tag}toggleNinas() restores state`);
      }

      // 7. Print lifecycle (beforeprint / afterprint)
      p.handleBeforePrint();
      rec.check(p.printingChanges !== null,
        `${tag}handleBeforePrint() prepares printingChanges`);
      p.handleAfterPrint();
      rec.check(p.printingChanges === null,
        `${tag}handleAfterPrint() cleans up printingChanges`);
    }

    rec.check(log.errors.length == 0,
      `no runtime errors during checks (${log.errors.join('; ')})`);
  }

  async function checkPrintAnnoModes(puzzles, cfg, rec) {
    const p = puzzles[0];
    if (!p) return;
    const select = document.getElementById(p.prefix + '-print-anno-mode');
    rec.check(select && select.options.length == 6,
      `print-anno-mode has 6 options (got ${select ? select.options.length : 0})`);
    if (!select) return;

    p.revealAll(false);
    const defs = p.frame.getElementsByClassName('xlv-definition');
    rec.check(defs.length > 0, 'revealed puzzle has at least one .xlv-definition');

    for (let mode = 0; mode <= 5; mode++) {
      select.value = String(mode);
      p.handleBeforePrint();
      const firstDef = defs[0];
      if (firstDef) {
        const defStyle = window.getComputedStyle(firstDef);
        const showDef = (mode == 0 || mode == 1 || mode == 3);
        if (showDef) {
          rec.check(defStyle.display != 'none', `annoMode ${mode}: .xlv-definition is visible`);
        } else {
          rec.check(defStyle.display == 'none', `annoMode ${mode}: .xlv-definition is hidden`);
        }
        const nextSib = firstDef.nextElementSibling;
        if (mode == 1 || mode == 3) {
          const needsPeriod = !/[.?!]$/.test(firstDef.textContent.trim());
          if (needsPeriod) {
            rec.check(nextSib && nextSib.textContent == '.',
              `annoMode ${mode}: trailing period added after .xlv-definition`);
          }
        }
      }
      const details = p.frame.getElementsByClassName('xlv-anno-details');
      if (details.length > 0) {
        const detDisplay = window.getComputedStyle(details[0]).display;
        if (mode >= 3) {
          rec.check(detDisplay == 'none', `annoMode ${mode}: .xlv-anno-details is hidden`);
        } else {
          rec.check(detDisplay != 'none', `annoMode ${mode}: .xlv-anno-details is visible`);
        }
      }
      const sols = p.frame.getElementsByClassName('xlv-solution');
      if (sols.length > 0) {
        const solDisplay = window.getComputedStyle(sols[0]).display;
        if (mode == 5) {
          rec.check(solDisplay == 'none', `annoMode ${mode}: .xlv-solution is hidden`);
        } else {
          rec.check(solDisplay != 'none', `annoMode ${mode}: .xlv-solution is visible`);
        }
      }
      p.handleAfterPrint();
    }
    if (defs.length > 0) {
      const nextSib = defs[0].nextElementSibling;
      rec.check(!(nextSib && nextSib.tagName == 'SPAN' && nextSib.textContent == '.'),
        'handleAfterPrint() removes injected trailing period');
    }

    // Exercise "Print crossword as HTML" modal
    const htmlBtn = document.getElementById(p.prefix + '-print-crossword-html');
    rec.check(!!htmlBtn && htmlBtn.textContent.trim() == 'Print crossword as HTML',
      'Print crossword as HTML button exists');
    if (htmlBtn) {
      select.value = '3';
      await p.printCrosswordAsHtml();
      const modal = document.querySelector('.xlv-print-html-modal');
      rec.check(!!modal, 'Print crossword as HTML opens modal');
      rec.check(p.printingChanges === null, 'live puzzle restored after opening print HTML modal');
      if (modal) {
        const clonedFrame = modal.querySelector('#' + p.prefix + '-print-html-frame');
        rec.check(!!clonedFrame, 'modal contains scoped print-rendered frame');
        if (clonedFrame) {
          const gridImg = clonedFrame.querySelector('img[alt="Crossword grid"]');
          rec.check(!!gridImg && gridImg.src.startsWith('data:image/png;base64,'),
            'print HTML modal renders crossword grid as PNG <img>');
          rec.check(clonedFrame.querySelectorAll('.xlv-controls, .xlv-button').length == 0,
            'print HTML modal strips interactive controls/buttons');
          rec.check(clonedFrame.querySelectorAll('.xlv-clue-text-raw').length == 0,
            'print HTML modal respects annoMode 3 (prunes .xlv-clue-text-raw)');
          rec.check(clonedFrame.querySelectorAll('.xlv-definition').length > 0,
            'print HTML modal respects annoMode 3 (keeps .xlv-definition)');
          const clonedGac = clonedFrame.querySelector('#' + p.prefix + '-print-html-grid-and-clues');
          const clonedPc1 = clonedFrame.querySelector('#' + p.prefix + '-print-html-printed-clues-1');
          const clonedClues = clonedFrame.querySelector('#' + p.prefix + '-print-html-clues');
          if (clonedGac && clonedPc1 && clonedClues) {
            rec.check(!!clonedGac.querySelector(':scope > table'),
              'print HTML modal uses HTML <table> layout for multi-column grid/clues');
            rec.check(!!(clonedPc1.compareDocumentPosition(clonedClues) & Node.DOCUMENT_POSITION_FOLLOWING),
              'print HTML modal keeps clue columns in natural DOM order (Col 1 before last col)');
          }
          // Copy button sits to the left of Close button, outside clonedFrame, and selects/copies clonedFrame
          const copyBtn = modal.querySelector('.xlv-print-html-copy');
          const closeBtn = modal.querySelector('.xlv-print-html-close');
          rec.check(!!copyBtn && !!closeBtn &&
            !clonedFrame.contains(copyBtn) &&
            !!(copyBtn.compareDocumentPosition(closeBtn) & Node.DOCUMENT_POSITION_FOLLOWING),
            'print HTML modal has copy button to the left of close button, outside cloned content');
          if (copyBtn) {
            copyBtn.click();
            const copySel = window.getSelection();
            rec.check(!copySel || copySel.rangeCount == 0,
              'copy button clears selection after copying');
          }
          // Ctrl-A selects only the cloned print frame, not the underlying page
          document.dispatchEvent(new KeyboardEvent('keydown', { key: 'a', ctrlKey: true, bubbles: true }));
          const sel = window.getSelection();
          rec.check(sel && sel.rangeCount == 1 && sel.getRangeAt(0).commonAncestorContainer === clonedFrame,
            'Ctrl-A inside print HTML modal selects only cloned print content');
          if (sel) sel.removeAllRanges();
        }
        // Dismiss via Escape key
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        rec.check(!document.querySelector('.xlv-print-html-modal'),
          'Escape key dismisses print HTML modal');
      }
      // Open again and dismiss by clicking outside (on modal backdrop)
      await p.printCrosswordAsHtml();
      const modal2 = document.querySelector('.xlv-print-html-modal');
      rec.check(!!modal2, 'Print crossword as HTML re-opens modal');
      if (modal2) {
        modal2.click();
        rec.check(!document.querySelector('.xlv-print-html-modal'),
          'clicking outside dismisses print HTML modal');
      }
      // Verify zoomed-out view on phones in portrait mode
      const origOnPhone = p.onPhone;
      const origGetVW = p.getViewportWidth;
      const origGetVH = p.getViewportHeight;
      try {
        p.onPhone = true;
        p.getViewportWidth = () => 390;
        p.getViewportHeight = () => 844;
        await p.printCrosswordAsHtml();
        const phoneModal = document.querySelector('.xlv-print-html-modal');
        if (phoneModal) {
          const cf = phoneModal.querySelector('#' + p.prefix + '-print-html-frame');
          const zoomInner = cf && cf.parentElement;
          const zoomOuter = zoomInner && zoomInner.parentElement;
          rec.check(!!zoomInner && zoomInner.style.transform.startsWith('scale('),
            'phone portrait print HTML modal zooms out content');
          rec.check(!!zoomOuter && parseFloat(zoomOuter.style.width) <= 390,
            'phone portrait print HTML modal fits within viewport width');
          p.closePrintHtmlModal();
        }
      } finally {
        p.onPhone = origOnPhone;
        p.getViewportWidth = origGetVW;
        p.getViewportHeight = origGetVH;
      }
    }

    // Verify "Print grid to image file:" controls (defaulting to .png)
    const imgBtn = document.getElementById(p.prefix + '-print-grid-img');
    const imgFmt = document.getElementById(p.prefix + '-print-grid-img-format');
    rec.check(!!imgBtn && !!imgFmt && imgFmt.value == 'png',
      'Print grid to image file controls exist and default to .png');
    if (imgFmt) {
      const opts = Array.from(imgFmt.options).map(o => o.value);
      rec.check(opts.includes('png') && opts.includes('svg'),
        'Print grid image format menu offers png and svg');
    }

    select.value = '0';
    p.clearAll(false);
  }

  function checkMultiLayer(puzzles, cfg, rec) {
    for (const p of puzzles) {
      rec.check(p.layers3d > 1, `${p.id}: layers3d > 1 (got ${p.layers3d})`);
    }
  }

  function check3dSnake(puzzles, cfg, rec) {
    checkMultiLayer(puzzles, cfg, rec);
    const p = puzzles[0];
    const snakeCells = p.getAllCells('A1');
    rec.check(snakeCells.length === 20 && snakeCells.endsOnStart === true,
              `A1 default snake has 20 cells with endsOnStart (got ${snakeCells.length}, ${snakeCells.endsOnStart})`);
    const seqCells = p.getAllCells('A22');
    rec.check(seqCells.length === 10,
              `A22 countShared sequential overlap has 10 cells (got ${seqCells.length})`);
    rec.check(p.clues['A22'].clueSpan.textContent.indexOf('+') < 0,
              `A22 + modifier is not rendered (${p.clues['A22'].clueSpan.textContent})`);
    const loopCells = p.getAllCells('A28');
    rec.check(loopCells.length === 12,
              `A28 countShared loop closure has 12 cells (got ${loopCells.length})`);
    rec.check(p.clues['A28'].clueSpan.textContent.indexOf('+') < 0,
              `A28 + modifier is not rendered (${p.clues['A28'].clueSpan.textContent})`);
  }

  function checkNodirClues(puzzles, cfg, rec) {
    for (const p of puzzles) {
      rec.check(p.hasNodirClues === true, `${p.id}: hasNodirClues is true`);
    }
  }

  function checkDiagramless(puzzles, cfg, rec) {
    for (const p of puzzles) {
      rec.check(p.hasDgmlessCells === true, `${p.id}: hasDgmlessCells is true`);
    }
  }

  function checkRebus(puzzles, cfg, rec) {
    for (const p of puzzles) {
      rec.check(p.hasRebusCells === true, `${p.id}: hasRebusCells is true`);
    }
  }

  function checkNinas(puzzles, cfg, rec) {
    const p = puzzles[0];
    if (!p) return;
    rec.check(p.ninas && p.ninas.length >= 4,
      `expected >= 4 nina groups (got ${p.ninas ? p.ninas.length : 0})`);
  }

  function checkQuestions(puzzles, cfg, rec) {
    const p = puzzles[0];
    if (!p) return;
    const qElts = p.frame.getElementsByClassName('xlv-question');
    rec.check(qElts.length >= 10,
      `has >= 10 .xlv-question entries (got ${qElts.length})`);
  }

  async function checkCompletionNotice(puzzles, cfg, rec) {
    const solvedPuz = puzzles.find(p => hasAnyGridSolutions(p));
    rec.check(!!solvedPuz, 'found solved puzzle in test-completion-notice');
    if (!solvedPuz) return;
    log.alerts.length = 0;
    for (let r = 0; r < solvedPuz.gridHeight; r++) {
      for (let c = 0; c < solvedPuz.gridWidth; c++) {
        const cell = solvedPuz.grid[r][c];
        if ((cell.isLight || cell.isDgmless) && !cell.prefill) {
          solvedPuz.setCellLetter(cell, cell.solution);
        }
      }
    }
    solvedPuz.updateAndSaveState();
    // fireCompletionEvent() is dispatched via setTimeout(..., 0)
    await new Promise(r => setTimeout(r, 50));
    rec.check(log.alerts.some(a => a.indexOf('Your solution is correct!') >= 0),
      `completion event fired alert with 'Your solution is correct!' (got: ${JSON.stringify(log.alerts)})`);
    solvedPuz.clearAll(false);
  }

  function checkAlternatives(puzzles, cfg, rec) {
    const p = puzzles[0];
    if (!p) return;
    p.revealAll(false);
    const r1c6 = p.grid[p.gridHeight - 1][5];
    p.setCellLetter(r1c6, 'Z');
    rec.check(p.checkAll(false, false) === true,
      'independent alternative r1c6:Z passes checkAll()');

    const r2c1 = p.grid[p.gridHeight - 2][0];
    const r2c7 = p.grid[p.gridHeight - 2][6];
    p.setCellLetter(r2c1, 'A');
    rec.check(p.checkAll(false, false) === false,
      'half of coupled alternative (r2c1:A alone) fails checkAll()');
    p.setCellLetter(r2c7, 'Y');
    rec.check(p.checkAll(false, false) === true,
      'both halves of coupled alternative (r2c1:A + r2c7:Y) pass checkAll()');
    p.clearAll(false);
  }

  function renderStandaloneBanner(pageName, rec) {
    const div = document.createElement('div');
    div.style.cssText = 'font-family:sans-serif;padding:8px 12px;margin:8px;' +
      'border:2px solid ' + (rec.fail ? '#c00;background:#fee' : '#080;background:#efe');
    let html = `<b>Exolve test (${pageName}):</b> ` +
      (rec.fail ? `FAILED (${rec.pass} passed, ${rec.fail} failed)` :
                  `passed (${rec.pass} checks)`);
    if (rec.failures.length) {
      html += '<ul>' + rec.failures.map(f => `<li style="color:#c00">${f}</li>`).join('') + '</ul>';
    }
    div.innerHTML = html;
    document.body.insertAdjacentElement('afterbegin', div);
  }

  window.addEventListener('load', async function() {
    // Yield a macrotask so <body onload="createPuzzle()"> handlers finish first.
    await new Promise(r => setTimeout(r, 0));
    const pageName = window.location.pathname.split('/').pop() || '';
    const cfg = PAGE_CONFIG[pageName] || {};
    const rec = {
      pass: 0, fail: 0, info: 0, failures: [], infos: [],
      check(cond, msg) {
        if (cond) this.pass++;
        else { this.fail++; this.failures.push(msg); }
      },
      infoMsg(msg) {
        this.info++;
        this.infos.push(msg);
      },
    };
    rec.info = rec.infoMsg; // alias to match rec.info(...)
    // Keep numeric counter separate from helper method
    let infoCount = 0;
    const recorder = {
      get pass() { return rec.pass; },
      get fail() { return rec.fail; },
      get infoCount() { return infoCount; },
      get failures() { return rec.failures; },
      get infos() { return rec.infos; },
      check(cond, msg) { rec.check(cond, msg); },
      info(msg) { infoCount++; rec.infos.push(msg); },
    };

    try {
      const puzzles = getPuzzles();
      runGenericChecks(puzzles, cfg, recorder);
      if (cfg.extra) {
        await cfg.extra(puzzles, cfg, recorder);
      }
    } catch (err) {
      recorder.check(false, `exception while running checks: ${err && err.stack ? err.stack : err}`);
    }

    const inIframe = (window.parent && window.parent !== window);
    if (inIframe) {
      window.parent.postMessage({
        source: 'exolve-test',
        page: pageName,
        pass: recorder.pass,
        fail: recorder.fail,
        info: recorder.infoCount,
        failures: recorder.failures,
        infos: recorder.infos,
      }, '*');
    } else {
      renderStandaloneBanner(pageName, recorder);
    }
  });
})();
