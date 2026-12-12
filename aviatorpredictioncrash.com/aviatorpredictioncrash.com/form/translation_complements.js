(() => {
    const dict = {
        "en": {
            "Choisissez votre plateforme pour démarrer": "Choose your platform to get started",
            "comment crée un compte certifié": "How to create a verified account",
            "On se retrouve sur WhatsApp": "Join us on WhatsApp",
            "Rejoignez notre chaîne pour suivre les publications et les nouvelles de la communauté.": "Join our channel for community updates and publications.",
            "Rejoindre la chaîne": "Join the channel",
            "Choisissez votre situation ci-dessous.": "Choose your situation below.",
            "Choisir MegaPari": "Choose MegaPari"
        },
        "ru": {
            "Choisissez votre plateforme pour démarrer": "Выберите платформу, чтобы начать",
            "comment crée un compte certifié": "Как создать подтверждённый аккаунт",
            "On se retrouve sur WhatsApp": "Присоединяйтесь к нам в WhatsApp",
            "Rejoignez notre chaîne pour suivre les publications et les nouvelles de la communauté.": "Подпишитесь на наш канал, чтобы следить за публикациями и новостями сообщества.",
            "Rejoindre la chaîne": "Присоединиться к каналу",
            "Choisissez votre situation ci-dessous.": "Выберите подходящий вариант ниже.",
            "Choisir MegaPari": "Выбрать MegaPari"
        },
        "es": {
            "Choisissez votre plateforme pour démarrer": "Elija su plataforma para comenzar",
            "comment crée un compte certifié": "Cómo crear una cuenta verificada",
            "On se retrouve sur WhatsApp": "Únase a nosotros en WhatsApp",
            "Rejoignez notre chaîne pour suivre les publications et les nouvelles de la communauté.": "Siga nuestro canal para conocer las publicaciones y novedades de la comunidad.",
            "Rejoindre la chaîne": "Unirse al canal",
            "Choisissez votre situation ci-dessous.": "Elija su situación a continuación.",
            "Choisir MegaPari": "Elegir MegaPari"
        },
        "pt": {
            "Choisissez votre plateforme pour démarrer": "Escolha a sua plataforma para começar",
            "comment crée un compte certifié": "Como criar uma conta verificada",
            "On se retrouve sur WhatsApp": "Junte-se a nós no WhatsApp",
            "Rejoignez notre chaîne pour suivre les publications et les nouvelles de la communauté.": "Siga o nosso canal para acompanhar as publicações e novidades da comunidade.",
            "Rejoindre la chaîne": "Aderir ao canal",
            "Choisissez votre situation ci-dessous.": "Escolha a sua situação abaixo.",
            "Choisir MegaPari": "Escolher MegaPari"
        },
        "ar": {
            "Choisissez votre plateforme pour démarrer": "اختر منصتك للبدء",
            "comment crée un compte certifié": "كيفية إنشاء حساب موثّق",
            "On se retrouve sur WhatsApp": "انضم إلينا على واتساب",
            "Rejoignez notre chaîne pour suivre les publications et les nouvelles de la communauté.": "تابع قناتنا للاطلاع على المنشورات وأخبار المجتمع.",
            "Rejoindre la chaîne": "الانضمام إلى القناة",
            "Choisissez votre situation ci-dessous.": "اختر حالتك أدناه.",
            "Choisir MegaPari": "اختيار MegaPari"
        },
        "zh": {
            "Choisissez votre plateforme pour démarrer": "选择平台以开始",
            "comment crée un compte certifié": "如何创建已验证账户",
            "On se retrouve sur WhatsApp": "在 WhatsApp 上加入我们",
            "Rejoignez notre chaîne pour suivre les publications et les nouvelles de la communauté.": "关注我们的频道，查看社区动态和发布内容。",
            "Rejoindre la chaîne": "加入频道",
            "Choisissez votre situation ci-dessous.": "请选择您的情况。",
            "Choisir MegaPari": "选择 MegaPari"
        },
        "tr": {
            "Choisissez votre plateforme pour démarrer": "Başlamak için platformunuzu seçin",
            "comment crée un compte certifié": "Doğrulanmış hesap nasıl oluşturulur",
            "On se retrouve sur WhatsApp": "WhatsApp’ta bize katılın",
            "Rejoignez notre chaîne pour suivre les publications et les nouvelles de la communauté.": "Topluluk haberleri ve paylaşımları için kanalımızı takip edin.",
            "Rejoindre la chaîne": "Kanala katıl",
            "Choisissez votre situation ci-dessous.": "Aşağıdan durumunuzu seçin.",
            "Choisir MegaPari": "MegaPari seç"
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
        const entries = Object.keys(dict.en).map(source => {
            const values = {
                fr: source
            };
            for (const [language, translated] of Object.entries(dict)) values[language] = translated[source] || source;
            return {
                values
            };
        });
        return {
            signature: dict,
            entries
        };
    });
})();