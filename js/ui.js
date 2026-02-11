/**
 * QR Studio — UI Helpers
 */
const UI = (() => {
    const templates = {
        text: () => `
            <div class="field">
                <label class="field-label">Texto</label>
                <textarea class="field-textarea" id="inputText" rows="3" placeholder="Escribe el texto que quieras codificar…"></textarea>
            </div>`,
        url: () => `
            <div class="field">
                <label class="field-label">Dirección URL</label>
                <input type="url" class="field-input" id="inputUrl" placeholder="https://ejemplo.com">
            </div>`,
        email: () => `
            <div class="field">
                <label class="field-label">Correo Electrónico</label>
                <input type="email" class="field-input" id="inputEmail" placeholder="correo@ejemplo.com">
            </div>
            <div class="field">
                <label class="field-label">Asunto (opcional)</label>
                <input type="text" class="field-input" id="inputEmailSubject" placeholder="Asunto">
            </div>
            <div class="field">
                <label class="field-label">Mensaje (opcional)</label>
                <textarea class="field-textarea" id="inputEmailBody" rows="2" placeholder="Cuerpo del mensaje"></textarea>
            </div>`,
        phone: () => `
            <div class="field">
                <label class="field-label">Número de Teléfono</label>
                <input type="tel" class="field-input" id="inputPhone" placeholder="+51 999 999 999">
            </div>`,
        wifi: () => `
            <div class="field">
                <label class="field-label">Nombre de Red (SSID)</label>
                <input type="text" class="field-input" id="inputSSID" placeholder="MiRedWiFi">
            </div>
            <div class="field">
                <label class="field-label">Contraseña</label>
                <input type="text" class="field-input" id="inputWifiPass" placeholder="Contraseña">
            </div>
            <div class="field">
                <label class="field-label">Seguridad</label>
                <select class="field-select" id="inputWifiEnc">
                    <option value="WPA">WPA / WPA2</option>
                    <option value="WEP">WEP</option>
                    <option value="nopass">Sin Contraseña</option>
                </select>
            </div>`,
        vcard: () => `
            <div class="field">
                <label class="field-label">Nombre Completo</label>
                <input type="text" class="field-input" id="inputVName" placeholder="Juan Pérez">
            </div>
            <div class="field">
                <label class="field-label">Teléfono</label>
                <input type="tel" class="field-input" id="inputVPhone" placeholder="+51 999 999 999">
            </div>
            <div class="field">
                <label class="field-label">Email</label>
                <input type="email" class="field-input" id="inputVEmail" placeholder="juan@ejemplo.com">
            </div>
            <div class="field">
                <label class="field-label">Organización (opcional)</label>
                <input type="text" class="field-input" id="inputVOrg" placeholder="Mi Empresa">
            </div>`
    };

    function renderFields(container, type) {
        const fn = templates[type];
        if (fn) container.innerHTML = fn();
    }

    function getData(type) {
        switch (type) {
            case 'text': return document.getElementById('inputText')?.value || '';
            case 'url': return document.getElementById('inputUrl')?.value || '';
            case 'email': {
                const e = document.getElementById('inputEmail')?.value || '';
                if (!e) return '';
                const s = document.getElementById('inputEmailSubject')?.value || '';
                const b = document.getElementById('inputEmailBody')?.value || '';
                const p = [];
                if (s) p.push('subject=' + encodeURIComponent(s));
                if (b) p.push('body=' + encodeURIComponent(b));
                return 'mailto:' + e + (p.length ? '?' + p.join('&') : '');
            }
            case 'phone': {
                const ph = document.getElementById('inputPhone')?.value || '';
                return ph ? 'tel:' + ph : '';
            }
            case 'wifi': {
                const ssid = document.getElementById('inputSSID')?.value || '';
                if (!ssid) return '';
                const pass = document.getElementById('inputWifiPass')?.value || '';
                const enc = document.getElementById('inputWifiEnc')?.value || 'WPA';
                return `WIFI:T:${enc};S:${ssid};P:${pass};;`;
            }
            case 'vcard': {
                const n = document.getElementById('inputVName')?.value || '';
                if (!n) return '';
                const ph = document.getElementById('inputVPhone')?.value || '';
                const em = document.getElementById('inputVEmail')?.value || '';
                const org = document.getElementById('inputVOrg')?.value || '';
                return ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + n, ph ? 'TEL:' + ph : '', em ? 'EMAIL:' + em : '', org ? 'ORG:' + org : '', 'END:VCARD'].filter(Boolean).join('\n');
            }
            default: return '';
        }
    }

    function getLabel(type) {
        switch (type) {
            case 'text': return document.getElementById('inputText')?.value?.substring(0, 35) || 'Texto';
            case 'url': return document.getElementById('inputUrl')?.value?.substring(0, 35) || 'URL';
            case 'email': return document.getElementById('inputEmail')?.value || 'Email';
            case 'phone': return document.getElementById('inputPhone')?.value || 'Teléfono';
            case 'wifi': return document.getElementById('inputSSID')?.value || 'WiFi';
            case 'vcard': return document.getElementById('inputVName')?.value || 'Contacto';
            default: return 'QR';
        }
    }

    // Toast
    function toast(msg, type = 'info', ms = 2500) {
        const container = document.getElementById('toastContainer');
        const icons = { success: 'ri-check-line', error: 'ri-error-warning-line', info: 'ri-information-line' };
        const el = document.createElement('div');
        el.className = `toast toast-enter toast-${type}`;
        el.innerHTML = `<i class="${icons[type] || icons.info}"></i><span>${msg}</span>`;
        container.appendChild(el);
        // Trigger reflow then show
        requestAnimationFrame(() => {
            el.classList.remove('toast-enter');
        });
        setTimeout(() => {
            el.classList.add('toast-exit');
            el.addEventListener('transitionend', () => el.remove());
        }, ms);
    }

    // History
    const HKEY = 'qr-studio-history';
    let history = [];

    function loadHistory() {
        try { history = JSON.parse(localStorage.getItem(HKEY)) || []; } catch { history = []; }
    }

    function saveHistory() { localStorage.setItem(HKEY, JSON.stringify(history)); }

    function addHistory(label, type, data) {
        history.unshift({
            text: label, type, data,
            date: new Date().toLocaleString('es-PE', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
        });
        if (history.length > 8) history.pop();
        saveHistory();
    }

    function clearHistory() { history = []; saveHistory(); }
    function getHistory() { return history; }

    const typeIcons = {
        text: 'ri-text', url: 'ri-link', email: 'ri-mail-line',
        phone: 'ri-phone-line', wifi: 'ri-wifi-line', vcard: 'ri-contacts-book-line'
    };

    function renderHistory(container) {
        if (!history.length) {
            container.innerHTML = '<div class="history-empty"><p>Sin historial</p></div>';
            return;
        }
        container.innerHTML = history.map((it, i) => `
            <div class="history-item" data-index="${i}">
                <div class="history-item-icon"><i class="${typeIcons[it.type] || 'ri-qr-code-line'}"></i></div>
                <div class="history-item-info">
                    <div class="history-item-text">${esc(it.text)}</div>
                    <div class="history-item-meta">${it.date}</div>
                </div>
                <span class="history-item-type">${it.type}</span>
            </div>
        `).join('');
    }

    function esc(s) { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

    return { renderFields, getData, getLabel, toast, loadHistory, addHistory, clearHistory, getHistory, renderHistory };
})();
