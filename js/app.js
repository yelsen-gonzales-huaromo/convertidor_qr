/**
 * QR Studio — App Controller
 */
document.addEventListener('DOMContentLoaded', () => {

    // Refs
    const themeToggle = document.getElementById('themeToggle');
    const typeTabs = document.getElementById('typeTabs');
    const dynamicFields = document.getElementById('dynamicFields');
    const qrSize = document.getElementById('qrSize');
    const sizeDisplay = document.getElementById('sizeDisplay');
    const colorFg = document.getElementById('colorFg');
    const colorBg = document.getElementById('colorBg');
    const swatchFg = document.getElementById('swatchFg');
    const swatchBg = document.getElementById('swatchBg');
    const errorLevelTabs = document.getElementById('errorLevelTabs');
    const qrOutput = document.getElementById('qrOutput');
    const qrPlaceholder = document.getElementById('qrPlaceholder');
    const qrResult = document.getElementById('qrResult');
    const qrDisplay = document.getElementById('qrDisplay');
    const actionBar = document.getElementById('actionBar');
    const statusDot = document.getElementById('statusDot');
    const historyList = document.getElementById('historyList');
    const btnClearHistory = document.getElementById('btnClearHistory');
    const btnGenerate = document.getElementById('btnGenerate');
    const btnPNG = document.getElementById('btnPNG');
    const btnSVG = document.getElementById('btnSVG');
    const btnCopy = document.getElementById('btnCopy');

    // State
    let currentType = 'text';
    let currentLevel = 'M';
    let hasQR = false;

    // Init
    UI.loadHistory();
    UI.renderHistory(historyList);
    UI.renderFields(dynamicFields, currentType);
    bindFieldListeners();

    // ---- Theme ----
    themeToggle.addEventListener('click', () => {
        const t = ThemeManager.toggle();
        UI.toast(t === 'dark' ? '🌙 Modo oscuro' : '☀️ Modo claro', 'info', 1500);
    });

    // ---- Type tabs ----
    typeTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('.type-btn');
        if (!btn || btn.classList.contains('active')) return;
        typeTabs.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentType = btn.dataset.type;
        UI.renderFields(dynamicFields, currentType);
        bindFieldListeners();
    });

    // ---- Generate button ----
    btnGenerate.addEventListener('click', () => generateQR());

    // ---- Size ----
    qrSize.addEventListener('input', (e) => {
        sizeDisplay.textContent = e.target.value + 'px';
    });

    // ---- Colors ----
    colorFg.addEventListener('input', (e) => {
        swatchFg.style.background = e.target.value;
    });
    colorBg.addEventListener('input', (e) => {
        swatchBg.style.background = e.target.value;
    });

    // ---- Error level ----
    errorLevelTabs.addEventListener('click', (e) => {
        const btn = e.target.closest('.level-btn');
        if (!btn || btn.classList.contains('active')) return;
        errorLevelTabs.querySelectorAll('.level-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentLevel = btn.dataset.level;
    });

    // ---- Actions ----
    btnPNG.addEventListener('click', downloadPNG);
    btnSVG.addEventListener('click', downloadSVG);
    btnCopy.addEventListener('click', copyQR);

    // ---- History ----
    btnClearHistory.addEventListener('click', () => {
        UI.clearHistory();
        UI.renderHistory(historyList);
        UI.toast('Historial limpiado', 'info', 1500);
    });

    historyList.addEventListener('click', (e) => {
        const item = e.target.closest('.history-item');
        if (!item) return;
        const idx = parseInt(item.dataset.index);
        const h = UI.getHistory();
        if (h[idx]) restoreHistory(h[idx]);
    });

    // ---- Field listeners ----
    function bindFieldListeners() {
        dynamicFields.querySelectorAll('input,textarea,select').forEach(el => {
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && el.tagName !== 'TEXTAREA') {
                    e.preventDefault();
                    generateQR();
                }
            });
        });
    }

    // ---- Generate ----
    function generateQR() {
        const data = UI.getData(currentType);

        if (!data || !data.trim()) {
            UI.toast('Ingresa contenido para generar', 'error', 2000);
            return;
        }

        const size = parseInt(qrSize.value);
        const ok = QREngine.generate(qrOutput, {
            text: data,
            size: size,
            colorFg: colorFg.value,
            colorBg: colorBg.value,
            errorLevel: currentLevel
        });

        if (ok) {
            qrPlaceholder.style.display = 'none';
            qrResult.style.display = '';
            actionBar.style.display = '';
            qrDisplay.classList.add('has-qr');
            statusDot.classList.add('active');
            hasQR = true;

            // Add to history
            const label = UI.getLabel(currentType);
            UI.addHistory(label, currentType, data);
            UI.renderHistory(historyList);

            UI.toast('QR generado', 'success', 1500);
        } else {
            UI.toast('Error al generar el QR', 'error');
        }
    }

    // ---- Downloads ----
    function downloadPNG() {
        if (!hasQR) return;
        const url = QREngine.toPNG(qrOutput);
        if (!url) return;
        const a = document.createElement('a');
        a.href = url;
        a.download = `qr-${Date.now()}.png`;
        a.click();
        UI.toast('PNG descargado', 'success');
    }

    function downloadSVG() {
        if (!hasQR) return;
        const size = parseInt(qrSize.value);
        const svg = QREngine.toSVG(qrOutput, size);
        if (!svg) return;
        const blob = new Blob([svg], { type: 'image/svg+xml' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `qr-${Date.now()}.svg`;
        a.click();
        URL.revokeObjectURL(a.href);
        UI.toast('SVG descargado', 'success');
    }

    async function copyQR() {
        if (!hasQR) return;
        try {
            const canvas = QREngine.getCanvas(qrOutput);
            if (!canvas) throw new Error('No canvas');
            const blob = await new Promise(r => canvas.toBlob(r, 'image/png'));
            await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);

            const orig = btnCopy.innerHTML;
            btnCopy.innerHTML = '<i class="ri-check-line"></i> Copiado';
            setTimeout(() => { btnCopy.innerHTML = orig; }, 1800);
            UI.toast('Copiado al portapapeles', 'success');
        } catch {
            UI.toast('No se pudo copiar', 'error');
        }
    }

    // ---- Restore history ----
    function restoreHistory(item) {
        const tab = typeTabs.querySelector(`[data-type="${item.type}"]`);
        if (tab) {
            typeTabs.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
            tab.classList.add('active');
            currentType = item.type;
        }
        UI.renderFields(dynamicFields, item.type);
        setTimeout(() => {
            const f = dynamicFields.querySelector('input,textarea');
            if (f && item.text) {
                f.value = item.text;
            }
            bindFieldListeners();
        }, 30);
        UI.toast('Restaurado', 'info', 1200);
    }
});
