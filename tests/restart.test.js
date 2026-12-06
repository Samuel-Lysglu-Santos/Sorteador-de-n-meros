const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const test = require("node:test");

test("reiniciar clears fields and result, then disables the button", () => {
    const resultLabel = { textContent: "Números sorteados: 3, 5" };
    const elements = {
        quantidade: { value: "2" },
        de: { value: "1" },
        ate: { value: "10" },
        "btn-reiniciar": { disabled: true }
    };
    const context = {
        document: {
            getElementById(id) {
                return elements[id];
            },
            querySelector() {
                return resultLabel;
            }
        }
    };

    const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
    vm.runInNewContext(app, context);

    context.reiniciar();

    assert.equal(elements.quantidade.value, "");
    assert.equal(elements.de.value, "");
    assert.equal(elements.ate.value, "");
    assert.equal(resultLabel.textContent, "Nenhum número sorteado ainda.");
    assert.equal(elements["btn-reiniciar"].disabled, true);
});
