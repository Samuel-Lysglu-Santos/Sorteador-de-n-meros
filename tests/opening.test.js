const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const test = require("node:test");

test("iniciarSorteador hides the opening and reveals the sorter", () => {
    const elements = {
        abertura: { hidden: false },
        sorteador: { hidden: true },
        quantidade: { value: "" },
        de: { value: "" },
        ate: { value: "" },
        "btn-reiniciar": { disabled: true },
        "video-abertura": {
            paused: false,
            pause() {
                this.paused = true;
            }
        }
    };
    const context = {
        document: {
            getElementById(id) {
                return elements[id];
            },
            querySelector() {
                return {};
            }
        }
    };

    const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
    vm.runInNewContext(app, context);

    context.iniciarSorteador();

    assert.equal(elements.abertura.hidden, true);
    assert.equal(elements.sorteador.hidden, false);
    assert.equal(elements["video-abertura"].paused, true);
});
