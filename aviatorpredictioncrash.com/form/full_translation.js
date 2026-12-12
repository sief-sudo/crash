(() => {
    const extras = {
        "en": {
            "Changer de bookmaker": "Change bookmaker",
            "Votre compte": "Your account",
            "Connexion": "Log in",
            "J’ai déjà un compte": "I already have an account",
            "Inscription": "Register",
            "Je n’ai pas encore de compte": "I do not have an account yet",
            "Pourquoi un compte est-il nécessaire ?": "Why is an account needed?",
            "Voir le tutoriel vidéo": "Watch the video tutorial"
        },
        "ru": {
            "Changer de bookmaker": "Сменить букмекера",
            "Votre compte": "Ваш аккаунт",
            "Connexion": "Вход",
            "J’ai déjà un compte": "У меня уже есть аккаунт",
            "Inscription": "Регистрация",
            "Je n’ai pas encore de compte": "У меня ещё нет аккаунта",
            "Pourquoi un compte est-il nécessaire ?": "Зачем нужен аккаунт?",
            "Voir le tutoriel vidéo": "Посмотреть видеоурок"
        },
        "es": {
            "Changer de bookmaker": "Cambiar de casa de apuestas",
            "Votre compte": "Su cuenta",
            "Connexion": "Iniciar sesión",
            "J’ai déjà un compte": "Ya tengo una cuenta",
            "Inscription": "Registrarse",
            "Je n’ai pas encore de compte": "Todavía no tengo una cuenta",
            "Pourquoi un compte est-il nécessaire ?": "¿Por qué se necesita una cuenta?",
            "Voir le tutoriel vidéo": "Ver el videotutorial"
        },
        "pt": {
            "Changer de bookmaker": "Mudar de casa de apostas",
            "Votre compte": "A sua conta",
            "Connexion": "Entrar",
            "J’ai déjà un compte": "Já tenho uma conta",
            "Inscription": "Registar",
            "Je n’ai pas encore de compte": "Ainda não tenho conta",
            "Pourquoi un compte est-il nécessaire ?": "Por que é necessária uma conta?",
            "Voir le tutoriel vidéo": "Ver o tutorial em vídeo"
        },
        "ar": {
            "Changer de bookmaker": "تغيير شركة المراهنات",
            "Votre compte": "حسابك",
            "Connexion": "تسجيل الدخول",
            "J’ai déjà un compte": "لدي حساب بالفعل",
            "Inscription": "إنشاء حساب",
            "Je n’ai pas encore de compte": "ليس لدي حساب بعد",
            "Pourquoi un compte est-il nécessaire ?": "لماذا يلزم حساب؟",
            "Voir le tutoriel vidéo": "مشاهدة الفيديو التعليمي"
        },
        "zh": {
            "Changer de bookmaker": "更换平台",
            "Votre compte": "您的账户",
            "Connexion": "登录",
            "J’ai déjà un compte": "我已有账户",
            "Inscription": "注册",
            "Je n’ai pas encore de compte": "我还没有账户",
            "Pourquoi un compte est-il nécessaire ?": "为什么需要账户？",
            "Voir le tutoriel vidéo": "观看视频教程"
        },
        "tr": {
            "Changer de bookmaker": "Bahis sitesini değiştir",
            "Votre compte": "Hesabınız",
            "Connexion": "Giriş yap",
            "J’ai déjà un compte": "Zaten bir hesabım var",
            "Inscription": "Kayıt ol",
            "Je n’ai pas encore de compte": "Henüz hesabım yok",
            "Pourquoi un compte est-il nécessaire ?": "Neden hesap gerekiyor?",
            "Voir le tutoriel vidéo": "Video eğitimini izle"
        }
    };

    // Bind text nodes to a local dictionary entry. Never replace an element, its
    // children, a link, form value or event handler during a language refresh.
    const createTranslator = window.playerCreateLocalTextTranslator ||
        (window.playerCreateLocalTextTranslator = function(getEntries) {
            const references = new WeakMap();
            let entries = [],
                reverse = new Map(),
                prefixes = [],
                signature = null;
            let pending = false;
            const normalise = text => text.replace(/['’]/g, '’').replace(/\s+/g, ' ').trim();
            const escapePattern = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

            function updateIndex() {
                const next = getEntries();
                if (next.signature === signature) return;
                signature = next.signature;
                entries = next.entries;
                reverse = new Map();
                prefixes = [];
                for (const entry of entries) {
                    for (const value of Object.values(entry.values)) {
                        const key = normalise(value);
                        if (!key) continue;
                        reverse.set(key, entry);
                        if (entry.prefix) prefixes.push({
                            entry,
                            key,
                            pattern: new RegExp(
                                '^\\s*' + escapePattern(key).replace(/’/g, "['’]").replace(/\s+/g, '\\s+') + '([\\s\\S]*)$')
                        });
                    }
                }
                // Match the longer phrase first if local phrases share a prefix.
                prefixes.sort((a, b) => b.key.length - a.key.length);
            }

            function render() {
                if (!document.body) return;
                updateIndex();
                const language = window.PLAYER_LANGUAGE ? .language || document.documentElement.lang || 'en';
                const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
                let node;
                while ((node = walker.nextNode())) {
                    const parent = node.parentElement;
                    if (!parent || parent.closest('script,style,textarea,input,select#language-select,[data-key],[contenteditable="true"]')) continue;
                    const current = node.nodeValue;
                    const key = normalise(current);
                    if (!key) continue;
                    let reference = references.get(node);
                    if (!reference || reference.last !== current || reference.signature !== signature) {
                        const entry = reverse.get(key);
                        reference = entry ? {
                            entry,
                            suffix: '',
                            signature
                        } : null;
                        if (!reference) {
                            for (const candidate of prefixes) {
                                if (!key.startsWith(candidate.key + ' ')) continue;
                                const match = current.match(candidate.pattern);
                                if (match) {
                                    reference = {
                                        entry: candidate.entry,
                                        suffix: match[1],
                                        signature
                                    };
                                    break;
                                }
                            }
                        }
                    }
                    if (!reference) {
                        references.delete(node);
                        continue;
                    }
                    const values = reference.entry.values;
                    const target = values[language] || values.en || values.fr;
                    if (!target) continue;
                    const leading = current.match(/^\s*/)[0];
                    const trailing = reference.suffix ? '' : current.match(/\s*$/)[0];
                    const translated = leading + target.trim() + (reference.suffix || trailing);
                    if (translated !== current) node.nodeValue = translated;
                    reference.last = translated;
                    references.set(node, reference);
                }
            }

            function schedule() {
                if (pending) return;
                pending = true;
                queueMicrotask(() => {
                    pending = false;
                    render();
                });
            }

            function start() {
                render();
                new MutationObserver(schedule).observe(document.body, {
                    childList: true,
                    characterData: true,
                    subtree: true
                });
            }
            if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
            else start();
            window.addEventListener('load', render);
            window.addEventListener('playerlanguagechange', render);
            return render;
        });

    createTranslator(() => {
        const all = window.translations;
        const brand = window.BOOKMAKER_NAME ||
            document.querySelector('[data-account-bookmaker]') ? .dataset.accountBookmaker ||
            document.querySelector('.choice-title') ? .textContent.match(/(?:MegaPari|Melbet|1xBet|MelBet|888Starz|BetWinner)/) ? .[0] || '1xBet';
        const render = text => text.replace(/{{bookmaker}}/g, brand);
        const entries = [];
        if (all && all.fr) {
            for (const key of Object.keys(all.fr)) {
                // The dictionaries contain a few local <strong>/<span> templates.
                // Translate their text segments without touching the existing tags.
                const segments = {};
                for (const [language, dictionary] of Object.entries(all)) {
                    const value = dictionary[key] || all.en ? .[key] || all.fr[key];
                    segments[language] = render(value).split(/<[^>]*>/g).filter(text => text.trim());
                }
                const count = segments.fr.length;
                for (let index = 0; index < count; index++) {
                    const values = {};
                    for (const [language, parts] of Object.entries(segments)) {
                        if (parts.length === count) values[language] = parts[index];
                    }
                    // A fragment cannot safely express a translation that changes
                    // template structure; the data-key renderer owns those nodes.
                    if (Object.keys(values).length === Object.keys(all).length) entries.push({
                        values
                    });
                }
            }
        }
        for (const source of Object.keys(extras.en)) {
            const values = {
                fr: source
            };
            for (const [language, dictionary] of Object.entries(extras)) values[language] = dictionary[source] || source;
            entries.push({
                values,
                prefix: true
            });
        }
        return {
            signature: (all ? 'ready:' : 'pending:') + brand,
            entries
        };
    });
})();