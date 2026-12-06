# Video Opening Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show `img/Abertura.mp4` as an opening screen and reveal the existing number sorter when the user clicks “Começar”.

**Architecture:** Keep both screens in `index.html`. Initially hide the sorter and show a full-viewport video opening; a small `iniciarSorteador(): void` function in `app.js` hides the opening and reveals the sorter. Use CSS for the opening layout and preserve the existing lottery code.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node.js built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-06-video-opening-design.md`

## Global Constraints

- Use `img/Abertura.mp4`.
- Play the video muted and in a loop until the user clicks “Começar”.
- Stop video playback when leaving the opening.
- Reveal the existing sorter without reloading the page.
- Do not change lottery behavior or add dependencies.

## Review Focus

- The sorter must start hidden despite `.container` using `display: flex`; test that the opening transition reveals it.
- The video must remain usable when autoplay is blocked; the “Começar” button must not depend on playback events. Verify manually in a browser.
- The video URL must resolve to the existing `img/Abertura.mp4` asset. Verify that the video loads in the browser without a failed asset request.
- Existing lottery controls must remain reachable after the transition. Verify manually by completing one draw.
- Keep the opening action keyboard accessible by using a native `<button>`. Verify with keyboard during the browser check.

---

### Task 1: Add the video opening and transition

**Files:**
- Modify: `index.html` — add the opening section with a video and “Começar” button; wrap the current sorter in `main#sorteador[hidden]`.
- Modify: `style.css` — style a full-viewport video opening and ensure `[hidden]` screens are not displayed.
- Modify: `app.js` — add `iniciarSorteador(): void`, which hides `#abertura` and reveals `#sorteador`.
- Create: `tests/opening.test.js` — test the screen transition using Node's built-in `node:test` and a minimal fake DOM; no dependencies.

**Interfaces:**
- HTML IDs: `abertura`, `video-abertura`, `sorteador`, and `btn-comecar`.
- JavaScript: `iniciarSorteador(): void`, called by the button's click handler.
- The test's fake `document.getElementById()` returns objects with a `hidden` property; retain a stub for the existing `document.querySelector()` call in `app.js`.

- [ ] **Step 1: Write the failing transition test.** In `tests/opening.test.js`, load `app.js` into a Node `vm` context with fake `#abertura` (`hidden: false`), `#sorteador` (`hidden: true`), and `#video-abertura` (a video stub with `pause()`) elements, then call `iniciarSorteador()`. Assert that the opening becomes hidden, the sorter becomes visible, and the video is paused.
- [ ] **Step 2: Run the test and confirm it fails because `iniciarSorteador` is not implemented.** Run: `node --test tests/opening.test.js`.
- [ ] **Step 3: Implement the opening and transition.** Add a `<video id="video-abertura">` with `autoplay muted loop playsinline` and source `img/Abertura.mp4`; place the “Começar” button over it. Add the opening/sorter visibility rule in CSS, then implement `iniciarSorteador()` to pause the video, hide the opening, and reveal the sorter; connect the button.
- [ ] **Step 4: Verify the test and syntax.** Run `node --test tests/opening.test.js` and `node --check app.js`; both must pass.
- [ ] **Step 5: Verify the page in a browser.** Confirm the opening appears first, the video loads from `img/Abertura.mp4`, “Começar” works with mouse and keyboard even if video playback is blocked, the sorter appears after the click, and one draw still works.
