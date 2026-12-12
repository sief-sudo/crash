/* Country is resolved on the server; this file never infers a manual preference from legacy storage. */
(() => {
    'use strict';
    const supported = ['fr', 'en', 'es', 'ar', 'zh', 'ru', 'pt', 'tr'];
    const valid = lang => supported.includes(lang);
    const cleanUrl = () => {
        const url = new URL(location.href);
        url.searchParams.delete('lang');
        url.searchParams.delete('lang_manual');
        return url;
    };
    let state = window.PLAYER_LANGUAGE;
    if (!state || !valid(state.language)) state = {
        language: 'en',
        source: 'browser',
        country: null
    };
    window.PLAYER_LANGUAGE = state;

    function apply(next) {
        window.PLAYER_LANGUAGE = next;
        document.documentElement.lang = next.language;
        document.documentElement.dir = next.language === 'ar' ? 'rtl' : 'ltr';
        if (document.body) document.body.classList.toggle('rtl', next.language === 'ar');
        const select = document.getElementById('language-select');
        if (select) select.value = next.source === 'manual' ? next.language : 'auto';
        window.dispatchEvent(new CustomEvent('playerlanguagechange', {
            detail: next
        }));
    }
    // Remove the legacy language keys only. Account and bookmaker storage stays intact.
    for (const storageName of ['localStorage', 'sessionStorage']) {
        try {
            window[storageName].removeItem('selectedLanguage');
        } catch (_) {}
    }
    // A copied/bookmarked lang=fr URL must never become a manual choice or propagate further.
    try {
        history.replaceState(history.state, '', cleanUrl().toString());
    } catch (_) {}
    apply(state);
    document.addEventListener('DOMContentLoaded', () => apply(window.PLAYER_LANGUAGE));

    window.playerSetManualLanguage = function(language) {
        if (language !== 'auto' && !valid(language)) return;
        const secure = location.protocol === 'https:' ? '; Secure' : '';
        document.cookie = 'player_manual_language_v2=' + (language === 'auto' ? '' : encodeURIComponent('v2:' + language)) +
            '; Max-Age=' + (language === 'auto' ? 0 : 31536000) + '; Path=/; SameSite=Lax' + secure;
        if (language !== 'auto') apply({
            language,
            source: 'manual',
            country: null
        });
        // Re-render server text too. Old lang parameters are removed before navigation.
        location.replace(cleanUrl().toString());
    };
    document.addEventListener('change', event => {
        if (!event.target || event.target.id !== 'language-select') return;
        if (event.isTrusted === false) return;
        event.stopImmediatePropagation();
        window.playerSetManualLanguage(event.target.value);
    }, true);

    let busy = false;
    let lastCheck = 0;
    async function refresh(force = false) {
        if (busy || document.visibilityState === 'hidden' || !window.PLAYER_LANGUAGE_ENDPOINT || (!force && Date.now() - lastCheck < 10000)) return;
        busy = true;
        lastCheck = Date.now();
        const controller = typeof AbortController === 'function' ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), 3500) : null;
        try {
            const url = new URL(window.PLAYER_LANGUAGE_ENDPOINT, location.href);
            url.searchParams.set('_', String(Date.now()));
            const response = await fetch(url, {
                credentials: 'same-origin',
                cache: 'no-store',
                headers: {
                    'Accept': 'application/json'
                },
                signal: controller ? controller.signal : undefined
            });
            if (!response.ok) return;
            const next = await response.json();
            if (!valid(next.language) || !['manual', 'country', 'browser'].includes(next.source)) return;
            // A failed geolocation keeps the documented browser fallback. No stale country wins.
            // Update without a page reload: bets, entered credentials, dialogs and animations continue.
            const previous = window.PLAYER_LANGUAGE;
            if (next.language !== previous.language || next.source !== previous.source || next.country !== previous.country) apply(next);
        } catch (_) { /* A refresh failure must not block login or gameplay. */ } finally {
            if (timer !== null) clearTimeout(timer);
            busy = false;
        }
    }
    window.playerRefreshLanguage = () => refresh(true);
    setInterval(() => refresh(), 60000);
    window.addEventListener('focus', () => refresh());
    window.addEventListener('online', () => refresh(true));
    window.addEventListener('pageshow', event => {
        if (event.persisted) refresh(true);
    });
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState !== 'hidden') refresh();
    });
})();