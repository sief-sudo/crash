/* Local UI-only additions. Account, block and registration decisions stay on the server. */
(() => {
    const rows = [{
            "values": {
                "fr": "🚀 Mettre à jour l'application",
                "en": "🚀 Update the app",
                "es": "🚀 Actualizar la aplicación",
                "ar": "🚀 تحديث التطبيق",
                "zh": "🚀 更新应用",
                "ru": "🚀 Обновить приложение",
                "pt": "🚀 Atualizar a aplicação",
                "tr": "🚀 Uygulamayı güncelle"
            }
        },
        {
            "values": {
                "fr": "Nouvelle version disponible !",
                "en": "New version available!",
                "es": "¡Nueva versión disponible!",
                "ar": "إصدار جديد متاح!",
                "zh": "有新版本可用！",
                "ru": "Доступна новая версия!",
                "pt": "Nova versão disponível!",
                "tr": "Yeni sürüm mevcut!"
            }
        },
        {
            "values": {
                "fr": "Une mise à jour de l'application est disponible.",
                "en": "An app update is available.",
                "es": "Hay una actualización de la aplicación.",
                "ar": "يتوفر تحديث للتطبيق.",
                "zh": "应用有可用更新。",
                "ru": "Доступно обновление приложения.",
                "pt": "Está disponível uma atualização.",
                "tr": "Uygulama güncellemesi mevcut."
            }
        },
        {
            "values": {
                "fr": "Mettez à jour maintenant pour bénéficier des dernières améliorations et prédictions.",
                "en": "Update now for the latest improvements and predictions.",
                "es": "Actualice ahora para recibir las últimas mejoras y predicciones.",
                "ar": "حدّث الآن للحصول على أحدث التحسينات والتوقعات.",
                "zh": "立即更新以获取最新改进和预测。",
                "ru": "Обновите приложение, чтобы получить улучшения и прогнозы.",
                "pt": "Atualize para receber as melhorias e previsões mais recentes.",
                "tr": "Son iyileştirmeler ve tahminler için şimdi güncelleyin."
            }
        },
        {
            "values": {
                "fr": "Mettre à jour maintenant",
                "en": "Update now",
                "es": "Actualizar ahora",
                "ar": "التحديث الآن",
                "zh": "立即更新",
                "ru": "Обновить сейчас",
                "pt": "Atualizar agora",
                "tr": "Şimdi güncelle"
            }
        },
        {
            "values": {
                "fr": "Plus tard (rappel dans 5 min)",
                "en": "Later (remind in 5 min)",
                "es": "Más tarde (recordar en 5 min)",
                "ar": "لاحقًا (تذكير بعد 5 دقائق)",
                "zh": "稍后（5分钟后提醒）",
                "ru": "Позже (напомнить через 5 мин)",
                "pt": "Mais tarde (lembrar em 5 min)",
                "tr": "Daha sonra (5 dk sonra hatırlat)"
            }
        },
        {
            "values": {
                "fr": "⚠️ Aucune connexion Internet. Veuillez vous connecter et réessayer.",
                "en": "⚠️ No Internet connection. Connect and try again.",
                "es": "⚠️ Sin conexión a Internet. Conéctese e inténtelo de nuevo.",
                "ar": "⚠️ لا يوجد اتصال بالإنترنت. اتصل وحاول مجددًا.",
                "zh": "⚠️ 无网络连接，请连接后重试。",
                "ru": "⚠️ Нет Интернета. Подключитесь и повторите попытку.",
                "pt": "⚠️ Sem Internet. Ligue-se e tente novamente.",
                "tr": "⚠️ İnternet bağlantısı yok. Bağlanıp tekrar deneyin."
            }
        },
        {
            "values": {
                "fr": "Connexion...",
                "en": "Logging in...",
                "es": "Conectando...",
                "ar": "جارٍ تسجيل الدخول...",
                "zh": "正在登录...",
                "ru": "Вход...",
                "pt": "A entrar...",
                "tr": "Giriş yapılıyor..."
            }
        },
        {
            "values": {
                "fr": "Inscription...",
                "en": "Registering...",
                "es": "Registrando...",
                "ar": "جارٍ التسجيل...",
                "zh": "正在注册...",
                "ru": "Регистрация...",
                "pt": "A registar...",
                "tr": "Kayıt yapılıyor..."
            }
        },
        {
            "values": {
                "fr": "✅ Déconnexion réussie.",
                "en": "✅ Logged out successfully.",
                "es": "✅ Sesión cerrada.",
                "ar": "✅ تم تسجيل الخروج.",
                "zh": "✅ 已退出登录。",
                "ru": "✅ Вы вышли из системы.",
                "pt": "✅ Sessão terminada.",
                "tr": "✅ Çıkış yapıldı."
            }
        },
        {
            "values": {
                "fr": "❌ Aucun compte trouvé avec cet identifiant pour {bookmaker}.",
                "en": "❌ No account found with this ID for {bookmaker}.",
                "es": "❌ No se encontró una cuenta con este ID en {bookmaker}.",
                "ar": "❌ لم يُعثر على حساب بهذا المعرّف لدى {bookmaker}.",
                "zh": "❌ 在{bookmaker}未找到此ID的账户。",
                "ru": "❌ Аккаунт с этим ID в {bookmaker} не найден.",
                "pt": "❌ Não foi encontrada uma conta com este ID em {bookmaker}.",
                "tr": "❌ {bookmaker} için bu kimlikle hesap bulunamadı."
            }
        },
        {
            "values": {
                "fr": "❌ Le mot de passe que vous avez entré n'est pas valide.",
                "en": "❌ The password you entered is invalid.",
                "es": "❌ La contraseña introducida no es válida.",
                "ar": "❌ كلمة المرور المدخلة غير صحيحة.",
                "zh": "❌ 您输入的密码无效。",
                "ru": "❌ Введённый пароль неверен.",
                "pt": "❌ A palavra-passe introduzida é inválida.",
                "tr": "❌ Girdiğiniz parola geçersiz."
            }
        },
        {
            "values": {
                "fr": "🚫 L’identifiant de ce nouveau compte ne correspond pas aux préfixes autorisés.",
                "en": "🚫 This new account ID does not match the allowed prefixes.",
                "es": "🚫 El ID de esta nueva cuenta no coincide con los prefijos permitidos.",
                "ar": "🚫 معرّف الحساب الجديد لا يطابق البادئات المسموح بها.",
                "zh": "🚫 新账户ID不符合允许的前缀。",
                "ru": "🚫 ID нового аккаунта не соответствует разрешённым префиксам.",
                "pt": "🚫 O ID desta conta não corresponde aos prefixos permitidos.",
                "tr": "🚫 Yeni hesap kimliği izin verilen öneklerle eşleşmiyor."
            }
        },
        {
            "values": {
                "fr": "🚫 Votre compte a été bloqué. Veuillez contacter l'administrateur.",
                "en": "🚫 Your account is blocked. Contact the administrator.",
                "es": "🚫 Su cuenta está bloqueada. Contacte con el administrador.",
                "ar": "🚫 تم حظر حسابك. تواصل مع المسؤول.",
                "zh": "🚫 您的账户已被封锁，请联系管理员。",
                "ru": "🚫 Аккаунт заблокирован. Свяжитесь с администратором.",
                "pt": "🚫 A sua conta foi bloqueada. Contacte o administrador.",
                "tr": "🚫 Hesabınız engellendi. Yöneticiyle iletişime geçin."
            }
        },
        {
            "values": {
                "fr": "⛔ Votre compte a été désactivé. Veuillez contacter l'administrateur.",
                "en": "⛔ Your account is disabled. Contact the administrator.",
                "es": "⛔ Su cuenta está desactivada. Contacte con el administrador.",
                "ar": "⛔ تم تعطيل حسابك. تواصل مع المسؤول.",
                "zh": "⛔ 您的账户已停用，请联系管理员。",
                "ru": "⛔ Аккаунт отключён. Свяжитесь с администратором.",
                "pt": "⛔ A sua conta foi desativada. Contacte o administrador.",
                "tr": "⛔ Hesabınız devre dışı. Yöneticiyle iletişime geçin."
            }
        },
        {
            "values": {
                "fr": "⏳ Votre compte est en cours de vérification. Veuillez patienter...",
                "en": "⏳ Your account is being verified. Please wait...",
                "es": "⏳ Su cuenta está siendo verificada. Espere...",
                "ar": "⏳ حسابك قيد التحقق. يرجى الانتظار...",
                "zh": "⏳ 正在验证您的账户，请稍候...",
                "ru": "⏳ Аккаунт проверяется. Подождите...",
                "pt": "⏳ A sua conta está em verificação. Aguarde...",
                "tr": "⏳ Hesabınız doğrulanıyor. Lütfen bekleyin..."
            }
        },
        {
            "values": {
                "fr": "❌ Votre compte est dans un état non autorisé. Veuillez contacter l'administrateur.",
                "en": "❌ Your account status does not allow access. Contact the administrator.",
                "es": "❌ El estado de su cuenta no permite acceso. Contacte con el administrador.",
                "ar": "❌ حالة حسابك لا تسمح بالدخول. تواصل مع المسؤول.",
                "zh": "❌ 您的账户状态不允许访问，请联系管理员。",
                "ru": "❌ Статус аккаунта не разрешает доступ. Свяжитесь с администратором.",
                "pt": "❌ O estado da conta não permite acesso. Contacte o administrador.",
                "tr": "❌ Hesap durumunuz erişime izin vermiyor. Yöneticiyle iletişime geçin."
            }
        },
        {
            "values": {
                "fr": "✅ Connexion réussie ! Redirection en cours...",
                "en": "✅ Login successful! Redirecting...",
                "es": "✅ ¡Inicio de sesión correcto! Redirigiendo...",
                "ar": "✅ تم تسجيل الدخول! جارٍ التحويل...",
                "zh": "✅ 登录成功！正在跳转...",
                "ru": "✅ Вход выполнен! Перенаправление...",
                "pt": "✅ Sessão iniciada! A redirecionar...",
                "tr": "✅ Giriş başarılı! Yönlendiriliyor..."
            }
        },
        {
            "values": {
                "fr": "✅ Inscription réussie ! Votre compte a été activé automatiquement pour {bookmaker}. Vous pouvez maintenant vous connecter.",
                "en": "✅ Registration successful! Your {bookmaker} account was activated automatically. You can now log in.",
                "es": "✅ ¡Registro correcto! Su cuenta de {bookmaker} se activó automáticamente. Ya puede iniciar sesión.",
                "ar": "✅ تم التسجيل! تم تفعيل حساب {bookmaker} تلقائيًا. يمكنك الآن تسجيل الدخول.",
                "zh": "✅ 注册成功！您的{bookmaker}账户已自动激活，现在可以登录。",
                "ru": "✅ Регистрация успешна! Аккаунт {bookmaker} активирован автоматически. Теперь можно войти.",
                "pt": "✅ Registo concluído! A conta {bookmaker} foi ativada automaticamente. Já pode entrar.",
                "tr": "✅ Kayıt başarılı! {bookmaker} hesabınız otomatik etkinleştirildi. Şimdi giriş yapabilirsiniz."
            }
        },
        {
            "values": {
                "fr": "Trop de tentatives de connexion. Veuillez réessayer dans 5 minutes.",
                "en": "Too many login attempts. Try again in 5 minutes.",
                "es": "Demasiados intentos de acceso. Inténtelo en 5 minutos.",
                "ar": "محاولات دخول كثيرة. حاول بعد 5 دقائق.",
                "zh": "登录尝试过多，请5分钟后重试。",
                "ru": "Слишком много попыток входа. Повторите через 5 минут.",
                "pt": "Demasiadas tentativas de acesso. Tente em 5 minutos.",
                "tr": "Çok fazla giriş denemesi. 5 dakika sonra tekrar deneyin."
            }
        },
        {
            "values": {
                "fr": "Trop de tentatives. Veuillez réessayer dans quelques minutes.",
                "en": "Too many attempts. Try again in a few minutes.",
                "es": "Demasiados intentos. Inténtelo en unos minutos.",
                "ar": "محاولات كثيرة. حاول بعد بضع دقائق.",
                "zh": "尝试过多，请几分钟后重试。",
                "ru": "Слишком много попыток. Повторите через несколько минут.",
                "pt": "Demasiadas tentativas. Tente em alguns minutos.",
                "tr": "Çok fazla deneme. Birkaç dakika sonra tekrar deneyin."
            }
        },
        {
            "values": {
                "fr": "Activation de la prédiction",
                "en": "Prediction activation",
                "es": "Activación de la predicción",
                "ar": "تفعيل التوقعات",
                "zh": "激活预测",
                "ru": "Активация прогноза",
                "pt": "Ativação da previsão",
                "tr": "Tahmin etkinleştirme"
            }
        },
        {
            "values": {
                "fr": "💰 Effectuez votre 1er dépôt après l’inscription pour permettre au système de détecter rapidement votre compte et activer la prédiction. 🚀",
                "en": "💰 Make your first deposit after registration so the system can detect your account and activate predictions. 🚀",
                "es": "💰 Realice su primer depósito tras registrarse para que el sistema detecte su cuenta y active las predicciones. 🚀",
                "ar": "💰 أجرِ أول إيداع بعد التسجيل ليتمكن النظام من اكتشاف حسابك وتفعيل التوقعات. 🚀",
                "zh": "💰 注册后首次存款，以便系统识别账户并激活预测。🚀",
                "ru": "💰 Сделайте первый депозит после регистрации, чтобы система распознала аккаунт и активировала прогнозы. 🚀",
                "pt": "💰 Faça o primeiro depósito após o registo para o sistema detetar a sua conta e ativar as previsões. 🚀",
                "tr": "💰 Sistemin hesabınızı algılayıp tahminleri etkinleştirmesi için kayıttan sonra ilk para yatırma işlemini yapın. 🚀"
            }
        },
        {
            "values": {
                "fr": "D’accord",
                "en": "OK",
                "es": "De acuerdo",
                "ar": "موافق",
                "zh": "确定",
                "ru": "Понятно",
                "pt": "Entendido",
                "tr": "Tamam"
            }
        },
        {
            "values": {
                "fr": "Votre compte a été désactivé. Veuillez contacter l’administrateur pour obtenir de l’aide.",
                "en": "Your account is disabled. Contact the administrator for help.",
                "es": "Su cuenta está desactivada. Contacte con el administrador para obtener ayuda.",
                "ar": "تم تعطيل حسابك. تواصل مع المسؤول للمساعدة.",
                "zh": "您的账户已停用，请联系管理员寻求帮助。",
                "ru": "Аккаунт отключён. Обратитесь к администратору за помощью.",
                "pt": "A sua conta foi desativada. Contacte o administrador para obter ajuda.",
                "tr": "Hesabınız devre dışı. Yardım için yöneticiyle iletişime geçin."
            }
        },
        {
            "values": {
                "fr": "Votre compte a été bloqué par l’administrateur. Veuillez contacter l’administrateur pour obtenir de l’aide.",
                "en": "Your account was blocked by the administrator. Contact the administrator for help.",
                "es": "El administrador bloqueó su cuenta. Contacte con él para obtener ayuda.",
                "ar": "تم حظر حسابك بواسطة المسؤول. تواصل معه للمساعدة.",
                "zh": "管理员已封锁您的账户，请联系管理员寻求帮助。",
                "ru": "Аккаунт заблокирован администратором. Обратитесь к нему за помощью.",
                "pt": "A conta foi bloqueada pelo administrador. Contacte-o para obter ajuda.",
                "tr": "Hesabınız yönetici tarafından engellendi. Yardım için yöneticiyle iletişime geçin."
            }
        }
    ];
    const aliases = {
        "Une erreur serveur inattendue est survenue.": "error-generic",
        "Méthode de requête non autorisée.": "error-generic",
        "Bookmaker invalide.": "error-generic",
        "Veuillez entrer votre identifiant.": "error-identifiant-empty",
        "Veuillez entrer votre identifiant {bookmaker}.": "error-identifiant-empty",
        "Veuillez entrer votre mot de passe.": "error-password-empty",
        "Veuillez entrer un mot de passe.": "error-password-empty",
        "L’identifiant doit être un nombre de 10 à 12 chiffres pour {bookmaker}.": "error-identifiant-format",
        "Le mot de passe doit contenir entre 6 et 12 caractères.": "error-password-length",
        "Vous devez accepter la politique de confidentialité.": "error-privacy-not-accepted",
        "Cet identifiant est déjà utilisé pour {bookmaker}.": "error-identifiant-taken",
        "❌ Les mots de passe ne correspondent pas !": "error-password-match",
        "❌ Veuillez accepter la politique de confidentialité pour vous inscrire.": "error-privacy-not-accepted"
    };
    if (!window.playerCreateLocalTextTranslator) return;
    window.playerCreateLocalTextTranslator(() => {
        const all = window.translations;
        const entries = [];
        const brands = ['1xBet', 'Melbet', 'MelBet', '888Starz', 'MegaPari', 'BetWinner'];
        for (const row of rows) {
            const choices = row.values.fr.includes('{bookmaker}') ? brands : [''];
            for (const brand of choices) {
                const values = {};
                for (const [language, text] of Object.entries(row.values)) values[language] = text.replaceAll('{bookmaker}', brand);
                entries.push({
                    values
                });
            }
        }
        if (all)
            for (const [source, key] of Object.entries(aliases)) {
                for (const brand of (source.includes('{bookmaker}') ? brands : [''])) {
                    const values = {
                        fr: source.replaceAll('{bookmaker}', brand)
                    };
                    for (const [language, dictionary] of Object.entries(all)) {
                        if (language !== 'fr') values[language] = (dictionary[key] || all.en ? .[key] || source).replaceAll('{{bookmaker}}', brand);
                    }
                    entries.push({
                        values
                    });
                }
            }
        return {
            signature: all ? 'ready' : 'pending',
            entries
        };
    });
})();