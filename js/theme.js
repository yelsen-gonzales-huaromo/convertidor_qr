/**
 * QR Studio — Theme
 */
const ThemeManager = (() => {
    const KEY = 'qr-studio-theme';

    function init() {
        const stored = localStorage.getItem(KEY);
        const theme = stored || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        document.documentElement.setAttribute('data-theme', theme);
    }

    function toggle() {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem(KEY, next);
        return next;
    }

    function get() {
        return document.documentElement.getAttribute('data-theme');
    }

    return { init, toggle, get };
})();

ThemeManager.init();
