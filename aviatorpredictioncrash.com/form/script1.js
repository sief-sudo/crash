// Les préférences PWA restent optionnelles lorsque le navigateur bloque son stockage.
function playerOptionalStorageRead(storageName, key) {
    try {
        return window[storageName].getItem(key);
    } catch (_) {
        return null;
    }
}

function playerOptionalStorageWrite(storageName, key, value) {
    try {
        window[storageName].setItem(key, value);
    } catch (_) {}
}

// ============================================
// SERVICE WORKER + SYSTÈME DE MISE À JOUR PWA ROBUSTE
// Bouton visible + rappel toutes les 5min jusqu'à mise à jour
// ============================================

// Clé pour savoir si l'update a été faite
const UPDATE_DONE_KEY = 'pwa-update-done-v4.0.3';
const UPDATE_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes

let swRegistration = null;
let updateIntervalId = null;
let updatePending = false;

// -----------------------------------------------
// INJECTION DES STYLES DU BOUTON DE MISE À JOUR
// (auto-injectés pour ne pas dépendre du CSS)
// -----------------------------------------------
(function injectUpdateStyles() {
    if (document.getElementById('pwa-update-styles')) return;
    const style = document.createElement('style');
    style.id = 'pwa-update-styles';
    style.textContent = `
        /* ===== BOUTON DE MISE À JOUR FLOTTANT ===== */
        #pwa-update-banner {
            position: fixed;
            bottom: 90px;
            left: 50%;
            transform: translateX(-50%) translateY(120px);
            z-index: 99999;
            display: flex;
            align-items: center;
            gap: 12px;
            background: linear-gradient(135deg, #1e40ff 0%, #7c3aed 100%);
            color: white;
            padding: 14px 22px;
            border-radius: 50px;
            box-shadow: 0 8px 30px rgba(30,64,255,0.55), 0 0 0 3px rgba(255,255,255,0.15);
            font-family: 'Poppins', sans-serif;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            border: none;
            outline: none;
            transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1), opacity 0.4s ease, box-shadow 0.3s ease;
            opacity: 0;
            pointer-events: none;
            max-width: 90vw;
            white-space: nowrap;
        }
        #pwa-update-banner.visible {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
            pointer-events: all;
        }
        #pwa-update-banner:hover {
            box-shadow: 0 12px 40px rgba(30,64,255,0.7), 0 0 0 4px rgba(255,255,255,0.25);
            transform: translateX(-50%) translateY(-3px);
        }
        #pwa-update-banner:active {
            transform: translateX(-50%) translateY(0);
        }
        /* Icône animée */
        #pwa-update-banner .update-icon {
            width: 28px;
            height: 28px;
            background: rgba(255,255,255,0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            animation: spin-update 2s linear infinite;
        }
        @keyframes spin-update {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        /* Badge pulsant sur le bouton */
        #pwa-update-banner .update-badge {
            background: #ff4444;
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            font-size: 11px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            animation: badge-pulse 1.5s ease-in-out infinite;
            flex-shrink: 0;
        }
        @keyframes badge-pulse {
            0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255,68,68,0.5); }
            50% { transform: scale(1.2); box-shadow: 0 0 0 6px rgba(255,68,68,0); }
        }

        /* ===== MODAL DE CONFIRMATION MISE À JOUR ===== */
        #pwa-update-modal {
            display: none;
            position: fixed;
            inset: 0;
            z-index: 999999;
            background: rgba(0,0,0,0.7);
            backdrop-filter: blur(6px);
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        #pwa-update-modal.active {
            display: flex;
        }
        #pwa-update-modal .modal-box {
            background: linear-gradient(145deg, #1a1a2e, #16213e);
            border: 1px solid rgba(255,255,255,0.12);
            border-radius: 24px;
            padding: 36px 28px;
            max-width: 380px;
            width: 100%;
            text-align: center;
            color: white;
            font-family: 'Poppins', sans-serif;
            animation: modal-pop 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }
        @keyframes modal-pop {
            from { transform: scale(0.7); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
        #pwa-update-modal .modal-icon {
            width: 72px;
            height: 72px;
            background: linear-gradient(135deg, #1e40ff, #7c3aed);
            border-radius: 50%;
            margin: 0 auto 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 32px;
            box-shadow: 0 8px 24px rgba(30,64,255,0.4);
        }
        #pwa-update-modal h3 {
            font-size: 1.4rem;
            font-weight: 700;
            margin-bottom: 12px;
            background: linear-gradient(135deg, #fff, #a5b4fc);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        #pwa-update-modal p {
            color: #94a3b8;
            font-size: 0.9rem;
            line-height: 1.6;
            margin-bottom: 28px;
        }
        #pwa-update-modal .btn-update-now {
            width: 100%;
            padding: 16px;
            background: linear-gradient(135deg, #1e40ff, #7c3aed);
            color: white;
            border: none;
            border-radius: 14px;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            margin-bottom: 12px;
            transition: all 0.3s ease;
            box-shadow: 0 6px 20px rgba(30,64,255,0.4);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }
        #pwa-update-modal .btn-update-now:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 30px rgba(30,64,255,0.5);
        }
        #pwa-update-modal .btn-later {
            width: 100%;
            padding: 12px;
            background: transparent;
            color: #64748b;
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 14px;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        #pwa-update-modal .btn-later:hover {
            color: #94a3b8;
            border-color: rgba(255,255,255,0.2);
        }

        /* ===== INSTALL PROMPT ===== */
        .install-prompt {
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%) translateY(200px);
            z-index: 9999;
            background: linear-gradient(145deg, #1a1a2e, #16213e);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 20px;
            padding: 20px;
            width: 90%;
            max-width: 400px;
            color: white;
            font-family: 'Poppins', sans-serif;
            box-shadow: 0 20px 60px rgba(0,0,0,0.5);
            transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }
        .install-prompt.show {
            transform: translateX(-50%) translateY(0);
        }
        .install-prompt-content {
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 15px;
        }
        .install-prompt-icon {
            width: 50px;
            height: 50px;
            border-radius: 12px;
        }
        .install-prompt-title {
            font-weight: 700;
            font-size: 1rem;
        }
        .install-prompt-description {
            font-size: 0.8rem;
            color: #94a3b8;
        }
        .install-prompt-buttons {
            display: flex;
            gap: 10px;
        }
        .install-btn {
            flex: 1;
            padding: 12px;
            background: linear-gradient(135deg, #1e40ff, #7c3aed);
            color: white;
            border: none;
            border-radius: 10px;
            font-weight: 600;
            cursor: pointer;
        }
        .dismiss-btn {
            flex: 1;
            padding: 12px;
            background: rgba(255,255,255,0.05);
            color: #94a3b8;
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 10px;
            cursor: pointer;
        }
    `;
    document.head.appendChild(style);
})();

// -----------------------------------------------
// INJECTION DU HTML : bannière + modal
// -----------------------------------------------
function injectUpdateUI() {
    if (document.getElementById('pwa-update-banner')) return;

    // Bannière flottante (bouton)
    const banner = document.createElement('button');
    banner.id = 'pwa-update-banner';
    banner.setAttribute('aria-label', 'Mettre à jour l\'application');
    banner.innerHTML = `
        <div class="update-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
                <path d="M23 4v6h-6"/>
                <path d="M1 20v-6h6"/>
                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
            </svg>
        </div>
        <span>🚀 Mettre à jour l'application</span>
        <div class="update-badge">1</div>
    `;
    banner.addEventListener('click', showUpdateModal);
    document.body.appendChild(banner);

    // Modal de confirmation
    const modal = document.createElement('div');
    modal.id = 'pwa-update-modal';
    modal.innerHTML = `
        <div class="modal-box">
            <div class="modal-icon">🔄</div>
            <h3>Nouvelle version disponible !</h3>
            <p>Une mise à jour de l'application est disponible. <br>
            Mettez à jour maintenant pour bénéficier des dernières améliorations et prédictions.</p>
            <button class="btn-update-now" id="btn-do-update">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
                    <path d="M23 4v6h-6"/>
                    <path d="M1 20v-6h6"/>
                    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
                </svg>
                Mettre à jour maintenant
            </button>
            <button class="btn-later" id="btn-update-later">Plus tard (rappel dans 5 min)</button>
        </div>
    `;
    modal.addEventListener('click', (e) => {
        if (e.target === modal) hideUpdateModal();
    });
    document.body.appendChild(modal);

    document.getElementById('btn-do-update').addEventListener('click', doUpdate);
    document.getElementById('btn-update-later').addEventListener('click', () => {
        hideUpdateModal();
        // Le rappel automatique dans 5min est déjà géré par l'intervalle
    });
}

function showUpdateBanner() {
    const banner = document.getElementById('pwa-update-banner');
    if (banner) {
        banner.classList.add('visible');
        console.log('🔔 Bannière de mise à jour affichée');
    }
}

function hideUpdateBanner() {
    const banner = document.getElementById('pwa-update-banner');
    if (banner) banner.classList.remove('visible');
}

function showUpdateModal() {
    const modal = document.getElementById('pwa-update-modal');
    if (modal) modal.classList.add('active');
}

function hideUpdateModal() {
    const modal = document.getElementById('pwa-update-modal');
    if (modal) modal.classList.remove('active');
}

function doUpdate() {
    hideUpdateModal();
    hideUpdateBanner();

    // Arrêter l'intervalle de rappel
    if (updateIntervalId) {
        clearInterval(updateIntervalId);
        updateIntervalId = null;
    }

    // Marquer comme mis à jour
    playerOptionalStorageWrite('localStorage', UPDATE_DONE_KEY, '1');

    // Demander au SW de s'activer immédiatement
    if (swRegistration && swRegistration.waiting) {
        swRegistration.waiting.postMessage({
            type: 'SKIP_WAITING'
        });
    }

    // Recharger après un court délai
    setTimeout(() => {
        window.location.reload(true);
    }, 500);
}

// -----------------------------------------------
// DÉMARRER LE RAPPEL TOUTES LES 5 MINUTES
// -----------------------------------------------
function startUpdateReminder() {
    if (updateIntervalId) clearInterval(updateIntervalId);

    // Afficher immédiatement
    showUpdateBanner();
    showUpdateModal();

    // Puis toutes les 5 minutes
    updateIntervalId = setInterval(() => {
        if (playerOptionalStorageRead('localStorage', UPDATE_DONE_KEY)) {
            clearInterval(updateIntervalId);
            return;
        }
        console.log('⏰ Rappel mise à jour (5 min)');
        showUpdateBanner();
        showUpdateModal();
    }, UPDATE_INTERVAL_MS);
}

// -----------------------------------------------
// ENREGISTREMENT SERVICE WORKER
// -----------------------------------------------
if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
        try {
            // Injecter l'UI dès que possible
            injectUpdateUI();

            const registration = await navigator.serviceWorker.register('/service-worker.js', {
                updateViaCache: 'none'
            });
            swRegistration = registration;
            console.log('✅ Service Worker enregistré:', registration.scope);

            // Si un SW attend déjà (page rechargée après update trouvée)
            if (registration.waiting && !playerOptionalStorageRead('localStorage', UPDATE_DONE_KEY)) {
                console.log('🔄 SW en attente détecté au chargement');
                updatePending = true;
                startUpdateReminder();
            }

            // Écouter les nouvelles mises à jour
            registration.addEventListener('updatefound', () => {
                const newWorker = registration.installing;
                if (!newWorker) return;
                console.log('🔍 Nouveau SW en cours d\'installation...');

                newWorker.addEventListener('statechange', () => {
                    if (newWorker.state === 'installed') {
                        if (navigator.serviceWorker.controller) {
                            // Nouvelle version installée, l'ancienne tourne encore
                            console.log('🆕 Nouvelle version installée, en attente d\'activation');
                            updatePending = true;
                            if (!playerOptionalStorageRead('localStorage', UPDATE_DONE_KEY)) {
                                startUpdateReminder();
                            }
                        }
                        // Sinon : premier install, pas besoin d'update
                    }
                });
            });

            // Quand le SW s'active (après SKIP_WAITING), recharger
            let refreshing = false;
            navigator.serviceWorker.addEventListener('controllerchange', () => {
                if (refreshing) return;
                refreshing = true;
                console.log('♻️ Nouveau SW actif, rechargement...');
                window.location.reload(true);
            });

            // Messages du SW
            navigator.serviceWorker.addEventListener('message', event => {
                const data = event.data;
                if (!data) return;
                if (data.type === 'SW_ACTIVATED') {
                    console.log('✅ SW activé, version:', data.version);
                }
                if (data.type === 'SW_RELOAD_PAGE') {
                    window.location.reload(true);
                }
            });

            // Vérification périodique des updates côté serveur (toutes les 5min)
            setInterval(async () => {
                try {
                    await registration.update();
                    console.log('🔍 Vérification SW update...');
                } catch (e) {
                    console.warn('Vérification SW échouée:', e);
                }
            }, UPDATE_INTERVAL_MS);

        } catch (error) {
            console.error('❌ Erreur Service Worker:', error);
        }
    });
}

// ============================================
// CONNEXION INTERNET
// ============================================
function checkOnlineStatus() {
    if (!navigator.onLine) {
        showPopup('error', '⚠️ Connexion Internet requise. Veuillez vous connecter pour utiliser l\'application.');
        document.querySelectorAll('button, .submit-btn, .start-game-button').forEach(btn => {
            btn.disabled = true;
            btn.style.opacity = '0.5';
            btn.style.cursor = 'not-allowed';
        });
        document.querySelectorAll('form').forEach(form => {
            form.style.pointerEvents = 'none';
            form.style.opacity = '0.5';
        });
    }
}

window.addEventListener('load', checkOnlineStatus);
window.addEventListener('online', () => {
    showPopup('success', '✅ Connexion rétablie');
    setTimeout(() => window.location.reload(), 1000);
});
window.addEventListener('offline', () => {
    showPopup('error', '⚠️ Connexion perdue. L\'application nécessite Internet pour fonctionner.');
    checkOnlineStatus();
});

// ============================================
// PWA INSTALLATION PROMPT
// ============================================
let deferredPrompt;
const installPromptShownKey = 'pwa-install-prompt-shown';
const installPromptDismissedKey = 'pwa-install-dismissed';

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (window.matchMedia('(display-mode: standalone)').matches ||
        playerOptionalStorageRead('localStorage', installPromptDismissedKey)) return;
    setTimeout(() => {
        if (!playerOptionalStorageRead('localStorage', installPromptShownKey)) {
            showInstallPrompt();
            playerOptionalStorageWrite('localStorage', installPromptShownKey, 'true');
        }
    }, 3000);
});

function showInstallPrompt() {
    const promptHTML = `
        <div class="install-prompt" id="installPrompt">
            <div class="install-prompt-content">
                <img src="image/2em.png" alt="App Icon" class="install-prompt-icon">
                <div class="install-prompt-text">
                    <div class="install-prompt-title" data-key="install-app-title">Installer l'application</div>
                    <div class="install-prompt-description" data-key="install-app-description">
                        Ajoutez cette app à votre écran d'accueil
                    </div>
                </div>
            </div>
            <div class="install-prompt-buttons">
                <button class="install-btn" id="installBtn" data-key="install-btn">Installer</button>
                <button class="dismiss-btn" id="dismissBtn" data-key="dismiss-btn">Plus tard</button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', promptHTML);
    const prompt = document.getElementById('installPrompt');
    if (typeof window.applyTranslations === 'function') window.applyTranslations();
    setTimeout(() => prompt.classList.add('show'), 100);
    document.getElementById('installBtn').addEventListener('click', async () => {
        if (!deferredPrompt) {
            showIOSInstallInstructions();
            return;
        }
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        hideInstallPrompt();
    });
    document.getElementById('dismissBtn').addEventListener('click', () => {
        playerOptionalStorageWrite('localStorage', installPromptDismissedKey, 'true');
        hideInstallPrompt();
    });
}

function hideInstallPrompt() {
    const prompt = document.getElementById('installPrompt');
    if (prompt) {
        prompt.classList.remove('show');
        setTimeout(() => prompt.remove(), 300);
    }
}

function showIOSInstallInstructions() {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    if (isIOS) {
        showPopup('info', `📱 Pour installer sur iOS:<br>1. Appuyez sur <strong>Partager</strong> (icône carré avec flèche)<br>2. Sélectionnez <strong>"Sur l'écran d'accueil"</strong><br>3. Appuyez sur <strong>Ajouter</strong>`);
    } else {
        showPopup('info', 'Installation disponible depuis le menu de votre navigateur');
    }
}

// ============================================
// FORM MANAGEMENT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    checkOnlineStatus();
    const loaderWrapper = document.getElementById('loader-wrapper');
    if (loaderWrapper) setTimeout(() => loaderWrapper.classList.add('loaded'), 200);

    const showLoginBtn = document.getElementById('show-login');
    const showSignupBtn = document.getElementById('show-signup');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const privacyModal = document.getElementById('privacy-modal');
    const privacyLinks = document.querySelectorAll('.privacy-link');
    const closeButtons = document.querySelectorAll('.close-button, .modal-close-btn');

    function activateForm(formToShow, buttonToActivate, formToHide, buttonToDeactivate) {
        if (formToHide && buttonToDeactivate) {
            formToHide.classList.remove('active');
            buttonToDeactivate.classList.remove('active');
        }
        formToShow.classList.add('active');
        buttonToActivate.classList.add('active');
    }

    if (showLoginBtn && showSignupBtn && loginForm && signupForm) {
        showLoginBtn.addEventListener('click', () => activateForm(loginForm, showLoginBtn, signupForm, showSignupBtn));
        showSignupBtn.addEventListener('click', () => activateForm(signupForm, showSignupBtn, loginForm, showLoginBtn));
    }

    privacyLinks.forEach(link => link.addEventListener('click', (e) => {
        e.preventDefault();
        privacyModal ? .classList.add('active');
    }));
    closeButtons.forEach(button => button.addEventListener('click', () => privacyModal ? .classList.remove('active')));
    window.addEventListener('click', (e) => {
        if (e.target === privacyModal) privacyModal.classList.remove('active');
    });

    // Le sélecteur est géré une seule fois par le bootstrap de langue.
});

// ============================================
// POPUP MESSAGE SYSTEM
// ============================================
function showPopup(type, message) {
    let popup = document.getElementById('message-popup');
    if (!popup) {
        popup = document.createElement('div');
        popup.id = 'message-popup';
        popup.className = 'message-popup';
        popup.innerHTML = `<div id="popup-icon" class="popup-icon"></div><p id="popup-text" class="popup-text"></p>`;
        document.body.appendChild(popup);
    }
    const icon = document.getElementById('popup-icon');
    const text = document.getElementById('popup-text');
    popup.classList.remove('success', 'error', 'info', 'show');
    if (type === 'success') {
        popup.classList.add('success');
        icon.innerHTML = '✓';
    } else if (type === 'error') {
        popup.classList.add('error');
        icon.innerHTML = '✕';
    } else if (type === 'info') {
        popup.classList.add('info');
        icon.innerHTML = 'ℹ';
    }
    text.innerHTML = message;
    setTimeout(() => popup.classList.add('show'), 10);
    setTimeout(() => popup.classList.remove('show'), 5000);
}

// ============================================
// BOOKMAKER THEME
// ============================================
function applyBookmakerTheme() {
    const bookmaker = playerOptionalStorageRead('sessionStorage', 'bookmaker') ||
        new URLSearchParams(window.location.search).get('bookmaker') || '1xbet';
    document.body.classList.remove('theme-1xbet', 'theme-melbet', 'theme-888starz', 'theme-megapari', 'theme-betwinner');
    document.body.classList.add('theme-' + bookmaker);
    const root = document.documentElement;
    const themes = {
        '1xbet': {
            '--primary-color': '#1e40ff',
            '--secondary-color': '#00d4ff',
            '--gradient-primary': 'linear-gradient(135deg, #1e40ff 0%, #4a6fff 100%)'
        },
        'melbet': {
            '--primary-color': '#ffd700',
            '--secondary-color': '#ff8c00',
            '--gradient-primary': 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)'
        },
        '888starz': {
            '--primary-color': '#c0392b',
            '--secondary-color': '#e74c3c',
            '--gradient-primary': 'linear-gradient(135deg, #c0392b 0%, #e74c3c 100%)'
        },
        'megapari': {
            '--primary-color': '#3498db',
            '--secondary-color': '#e74c3c',
            '--gradient-primary': 'linear-gradient(135deg, #3498db 0%, #e74c3c 100%)'
        },
        'betwinner': {
            '--primary-color': '#116d12',
            '--secondary-color': '#22a823',
            '--gradient-primary': 'linear-gradient(135deg, #116d12 0%, #22a823 100%)'
        },
    };
    const t = themes[bookmaker] || themes['1xbet'];
    for (const [prop, val] of Object.entries(t)) {
        root.style.setProperty(prop, val);
    }
}
document.addEventListener('DOMContentLoaded', applyBookmakerTheme);

// ============================================
// UTILITAIRES
// ============================================
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const btn = input.parentElement.querySelector('.toggle-password');
    const icon = btn.querySelector('.eye-icon');
    if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = '🙈';
    } else {
        input.type = 'password';
        icon.textContent = '👁️';
    }
}

function copyPromoCode() {
    const promoCode = 'HACKZZ1';
    navigator.clipboard.writeText(promoCode).then(() => {
        const btn = document.querySelector('.copy-promo-btn');
        if (!btn) return;
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="copy-icon">✓</span><span class="copy-text">Copié !</span>';
        btn.style.background = '#00ff88';
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 2000);
    }).catch(() => alert('Code promo: HACKZZ1'));
}

function calculatePasswordStrength(password) {
    let strength = 0;
    if (password.length >= 6) strength += 25;
    if (password.length >= 10) strength += 25;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    return Math.min(strength, 100);
}

function updateStrengthBar(strength) {
    const bar = document.querySelector('.strength-bar');
    if (bar) {
        bar.style.width = strength + '%';
        if (strength < 50) bar.style.background = '#ff3d71';
        else if (strength < 75) bar.style.background = '#ffd700';
        else bar.style.background = '#00ff88';
    }
}

// Exports globaux
window.showPopup = showPopup;
window.applyBookmakerTheme = applyBookmakerTheme;
window.togglePassword = togglePassword;
window.copyPromoCode = copyPromoCode;
window.calculatePasswordStrength = calculatePasswordStrength;
window.updateStrengthBar = updateStrengthBar;