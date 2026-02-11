/**
 * QR Studio — QR Engine
 * Uses qrcodejs (same library as the working prototype).
 */
const QREngine = (() => {
    let qrInstance = null;

    /**
     * Generate QR into the target div element.
     */
    function generate(container, opts) {
        const { text, size = 256, colorFg = '#000000', colorBg = '#FFFFFF', errorLevel = 'M' } = opts;
        if (!text || !text.trim()) return false;

        try {
            // Clear previous
            container.innerHTML = '';

            // Map error level string to QRCode constant
            const levels = {
                'L': QRCode.CorrectLevel.L,
                'M': QRCode.CorrectLevel.M,
                'Q': QRCode.CorrectLevel.Q,
                'H': QRCode.CorrectLevel.H
            };

            qrInstance = new QRCode(container, {
                text: text,
                width: size,
                height: size,
                colorDark: colorFg,
                colorLight: colorBg,
                correctLevel: levels[errorLevel] || QRCode.CorrectLevel.M
            });

            return true;
        } catch (e) {
            console.error('QR generation error:', e);
            return false;
        }
    }

    /**
     * Get the canvas element from the QR output.
     */
    function getCanvas(container) {
        return container.querySelector('canvas');
    }

    /**
     * Export as PNG data URL.
     */
    function toPNG(container) {
        const canvas = getCanvas(container);
        return canvas ? canvas.toDataURL('image/png') : null;
    }

    /**
     * Export as SVG (wraps the canvas image).
     */
    function toSVG(container, size) {
        const canvas = getCanvas(container);
        if (!canvas) return null;
        const imgData = canvas.toDataURL('image/png');
        return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
            <image href="${imgData}" width="${size}" height="${size}"/>
        </svg>`;
    }

    return { generate, getCanvas, toPNG, toSVG };
})();
