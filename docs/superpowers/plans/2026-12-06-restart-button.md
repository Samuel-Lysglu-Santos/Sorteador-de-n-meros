# Restart Button Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Enable the restart button after all three number fields are filled and make it reset the form and result.

**Architecture:** Keep the existing `alterarStatusBotao()` as the source of truth for enabled state. Call it when any input changes and after reset; add `reiniciar()` in `app.js` to clear the inputs and restore the result label.

**Tech Stack:** HTML, vanilla JavaScript, Node.js built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-06-restart-button-design.md`

## Global Constraints

- Enable “Reiniciar” only when quantity, start, and end fields are all filled.
- Reset all three fields and restore the initial result message.
- Do not alter number generation or add dependencies.

## Review Focus

- The button starts disabled when the page loads with empty inputs. Verify in browser.
- Filling all three fields enables the button; leaving any one empty disables it again. Verify in browser.
- Reset clears each field and the result, then disables the button. The automated test covers this.
- Existing sort behavior still works after reset. Verify one new draw in browser.
- Empty or partially filled inputs cannot make “Reiniciar” active. Verify in browser.

---

### Task 1: Implement restart behavior

**Files:**
- Modify: `index.html` — initially disable the restart button and update its state on each input event.
- Modify: `app.js` — implement `reiniciar()` and preserve `alterarStatusBotao()` as the state check.
- Modify: `style.css` — keep disabled buttons from showing active hover/click effects and use a not-allowed cursor.
- Create: `tests/restart.test.js` — exercise reset behavior with Node's built-in `node:test` and a minimal fake DOM.

**Interfaces:**
- HTML input IDs: `quantidade`, `de`, and `ate`; each invokes `alterarStatusBotao()` on input.
- Button ID: `btn-reiniciar`; its `disabled` property is set by `alterarStatusBotao()`.
- JavaScript: `reiniciar(): void`, called by the existing button click handler.

- [ ] **Step 1: Write the failing reset test.** Load `app.js` in a Node `vm` context with non-empty input values, a fake restart button, and a fake result label. Call `reiniciar()` and assert that all three inputs are empty, the label says `Nenhum número sorteado ainda.`, and the button is disabled.
- [ ] **Step 2: Run the test and confirm it fails because `reiniciar` is not implemented.** Run: `node --test tests/restart.test.js`.
- [ ] **Step 3: Implement restart and status updates.** Add `reiniciar()` to clear the three inputs, call `exibirNumerosSorteados([])`, and call `alterarStatusBotao()`. Add input handlers for all three fields and the initial `disabled` attribute to `#btn-reiniciar`. Prevent hover and active styles from applying to disabled buttons.
- [ ] **Step 4: Verify tests and syntax.** Run `node --test` and `node --check app.js`; both must pass.
- [ ] **Step 5: Verify the full flow in a browser.** Confirm the initial disabled state, activation after all three values are entered, deactivation when a value is cleared, reset behavior, and a successful draw after reset.
