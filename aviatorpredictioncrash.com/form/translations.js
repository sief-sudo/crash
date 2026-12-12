/**
 * form/translations.js
 * VERSION COMPLÈTE - Toutes les langues avec vidéo tutoriel et chatbot
 * Langues supportées: FR, EN, ES, AR, ZH, RU, PT, TR
 */

const translations = {
    // ========================================
    // FRANÇAIS (Langue par défaut)
    // ========================================
    "fr": {
        // === Authentification ===
        "show-login": "Connexion",
        "show-signup": "Inscription",
        "promo-code-title": "Code promo: HACKZZ1",
        "promo-code-text": "Pour des raisons de fonctionnalité de l'application, vous devez obligatoirement utiliser le code promo : HACKZZ1 lors de votre inscription complète ou par téléphone. Ce code garantit que votre compte est compatible avec les fonctionnalités de l'application. (NB: le mot de passe ne doit en aucun cas être celui de {{bookmaker}} jamais) ⚠️ Pas compatible avec les comptes créés en 1 clic.",
        "login-id-label": "Identifiant {{bookmaker}}",
        "login-id-placeholder": "Entrez votre identifiant",
        "password-label": "Mot de passe",
        "password-placeholder": "Entrez votre mot de passe",
        "login-btn": "Se connecter",
        "signup-link-text": "Créer un compte sur {{bookmaker}}",
        "signup-id-label": "Identifiant {{bookmaker}}",
        "signup-id-placeholder": "Entrez un identifiant {{bookmaker}}",
        "confirm-password-label": "Confirmer le mot de passe",
        "confirm-password-placeholder": "Confirmez votre mot de passe",
        "privacy-checkbox-label": "J'ai lu la ",
        "privacy-link-text": "politique de confidentialité",
        "signup-btn": "S'inscrire",
        "privacy-modal-title": "Politique de confidentialité",
        "privacy-modal-text": "Lorsque vous utilisez notre application, nous ne collectons aucune de vos informations personnelles. La connexion à votre compte {{bookmaker}} se fait directement sur leur plateforme, et vos identifiants ne sont ni stockés, ni traités par notre système.",
        "modal-close-btn": "Fermer",

        // === Page Choix Bookmaker ===
        "choice-title": "Choisissez votre bookmaker",
        "choice-text": "Pour continuer, veuillez choisir votre plateforme préférée.",
        "badge-recommended": "Recommandé",
        "badge-popular": "Populaire",
        "feature-reliability": "Fiabilité 100%",
        "feature-activation": "Activation rapide",
        "feature-support": "Support 24/7",
        "cta-choose-1xbet": "Choisir 1xBet",
        "cta-choose-melbet": "Choisir Melbet",
        "cta-choose-888starz": "Choisir 888Starz",
        "cta-choose-megapari": "Choisir MegaPari",
        "cta-choose-betwinner": "Choisir BetWinner",
        "info-card-important": "Important",
        "info-card-advice": "Conseil",
        "info-card-security": "Sécurité",
        "info-card-promo-required": "Code promo obligatoire : <strong class=\"promo-highlight\">HACKZZ1</strong>",
        "info-card-promo-warning": "Sans ce code, l'application ne fonctionnera pas",
        "footer-security-text": "Vos données sont sécurisées et confidentielles",
        "hack-guarantee-message": "Les deux plateformes sont 100% fiables avec notre système.",
        "deposit-message": "<strong>💰 Un dépôt est obligatoire dans votre compte {{bookmaker}}</strong> afin que l'application reconnaisse votre compte et active les meilleures prédictions. Inscrivez-vous avec le code promo <strong>HACKZZ1</strong> pour activer le hack.",
        "deposit-notice": "💰 Un dépôt est obligatoire dans votre compte {{bookmaker}} afin que l'application reconnaisse votre compte et active les meilleures prédictions.",
        "welcome-deposit-notice": "<strong>💰 Un dépôt est obligatoire dans votre compte {{bookmaker}}</strong> afin que l'application reconnaisse votre compte et active les meilleures prédictions.",
        "warning-deposit-title": "Dépôt Obligatoire",
        "warning-deposit-text": "<strong>Un dépôt est obligatoire dans votre compte {{bookmaker}}</strong> afin que l'application reconnaisse votre compte et active les meilleures prédictions.",

        // === Page Index / Bienvenue ===
        "welcome-title": "Bienvenue",
        "welcome-text-1": "⚠️ IMPORTANT – INSCRIPTION OBLIGATOIRE AVEC CODE PROMO : HACKZZ1",
        "welcome-description": "Pour utiliser l'application et recevoir les bonnes prédictions, vous devez obligatoirement créer votre compte <strong>{{bookmaker}}</strong> avec le code promo : <span class=\"promo-code-highlight\">HACKZZ1</span>. Sans ce code, l'application ne s'active pas et ne pourra pas se connecter à votre compte, donc aucune prédiction ne sera disponible.",
        "welcome-text-note": "📌 Rappel : L'application est conçue pour fonctionner uniquement avec les comptes créés avec le code promo HACKZZ1. Toute autre méthode d'inscription rendra l'accès impossible.",
        "security-password-note": "NB: Le mot de passe ne doit en aucun cas être celui de {{bookmaker}} jamais",
        "start-game-button": "Commencer à jouer",

        // === Vidéo Tutoriel ===
        "video-tutorial-button": "📺 Voir le tutoriel vidéo",
        "video-modal-title": "Tutoriel d'utilisation",
        "video-loading": "Chargement de la vidéo...",
        "video-tutorial-description": "Regardez notre tutoriel complet sur Facebook",
        "video-fallback-text": "La vidéo ne peut pas être chargée directement.",
        "video-watch-on-facebook": "Voir sur Facebook",

        // === Chatbot ===
        "chatbot-title": "Assistant IA",
        "chatbot-status-online": "En ligne",
        "chatbot-placeholder": "Écrivez votre message...",
        "chatbot-welcome": "👋 Bonjour ! Je suis votre assistant IA. Comment puis-je vous aider aujourd'hui ?",
        "chatbot-quick-usage": "📱 Utilisation",
        "chatbot-quick-predictions": "🎯 Prédictions",
        "chatbot-quick-promo": "🎁 Code promo",

        // === Jeu ===
        "game-instruction": "Cliquez sur la première cote pour commencer à révéler votre destin, en remontant.",
        "game-over-instruction": "Recommencer la partie",
        "system-status": "Système actif",
        "precision": "Précision",
        "games-played": "Parties jouées",

        // === Compte Bloqué ===
        "blocked-account-title": "Compte inactif",
        "blocked-account-message": "Le système détecte que l'identifiant que vous avez utilisé n'a pas été créé avec le code promo : HACKZZ1. Pour activer l'application et obtenir les bons pronostics, vous devez créer un nouveau compte {{bookmaker}} avec le code promo : HACKZZ1.",

        // === Modal Avertissement ===
        "warning-modal-title": "⚠️ Rappel Important",
        "warning-promo-title": "Code Promo HACKZZ1 Requis",
        "warning-promo-text": "Les prédictions seront <strong>ERRONÉES</strong> si vous n'avez pas utilisé le code promo <span class=\"highlight-code\">HACKZZ1</span> lors de votre inscription chez <strong>{{bookmaker}}</strong>.",
        "warning-strategy-title": "Stratégie de Gains Optimale",
        "warning-strategy-intro": "Pour maximiser vos bénéfices et minimiser les risques :",
        "warning-strategy-limit": "Limitez vos gains à la cote <span class=\"highlight-cote\">x6.71</span>",
        "warning-strategy-withdraw": "Retirez vos gains régulièrement",
        "warning-strategy-never": "Ne dépassez jamais <span class=\"highlight-cote\">x6.71</span> pour rester dans la zone de sécurité",
        "warning-footer-note": "💡 Ce rappel s'affichera pour vos 4 premières parties",
        "warning-modal-button": "J'ai Compris",

        // === Installation PWA ===
        "install-app-title": "Installer l'application",
        "install-app-description": "Ajoutez cette app à votre écran d'accueil pour un accès rapide",
        "install-btn": "Installer",
        "dismiss-btn": "Plus tard",

        // === Navigation ===
        "back-to-home": "Retour à l'accueil",
        "logout": "Déconnexion",

        // === Messages d'erreur ===
        "success-login": "Connexion réussie !",
        "success-registration": "Inscription réussie ! Redirection...",
        "error-login": "Échec de la connexion. Veuillez vérifier votre identifiant et mot de passe.",
        "error-registration": "Échec de l'inscription. L'identifiant existe peut-être déjà ou les mots de passe ne correspondent pas.",
        "error-identifiant-empty": "L'identifiant est vide",
        "error-identifiant-format": "L'identifiant doit comporter entre 10 et 12 chiffres.",
        "error-password-empty": "Le mot de passe est vide.",
        "error-password-length": "Le mot de passe doit comporter entre 6 et 12 caractères.",
        "error-password-match": "Les mots de passe ne correspondent pas.",
        "error-privacy-not-accepted": "Veuillez accepter la politique de confidentialité.",
        "error-identifiant-taken": "Cet identifiant existe déjà pour {{bookmaker}}.",
        "error-generic": "Une erreur est survenue. Veuillez réessayer.",

        // === Divers ===
        "form-title": "HACKZZ1 - Prédictions Crash",
        "option-1xbet": "1xBet",
        "option-melbet": "Melbet",
        "option-888starz": "888Starz",
        "option-megapari": "MegaPari",
        "option-betwinner": "BetWinner"
    },

    // ========================================
    // ANGLAIS
    // ========================================
    "en": {
        // === Authentication ===
        "show-login": "Login",
        "show-signup": "Sign Up",
        "promo-code-title": "Promo code: HACKZZ1",
        "promo-code-text": "For the application to work correctly, you must use the promo code: HACKZZ1 during your full or phone registration. This code ensures that your account is compatible with the application's features. (Note: The password should never be the same as your {{bookmaker}} password) ⚠️ Not compatible with 1-click created accounts.",
        "login-id-label": "{{bookmaker}} ID",
        "login-id-placeholder": "Enter your ID",
        "password-label": "Password",
        "password-placeholder": "Enter your password",
        "login-btn": "Log In",
        "signup-link-text": "Create an account on {{bookmaker}}",
        "signup-id-label": "{{bookmaker}} ID",
        "signup-id-placeholder": "Enter a {{bookmaker}} ID",
        "confirm-password-label": "Confirm Password",
        "confirm-password-placeholder": "Confirm your password",
        "privacy-checkbox-label": "I have read the ",
        "privacy-link-text": "privacy policy",
        "signup-btn": "Sign Up",
        "privacy-modal-title": "Privacy Policy",
        "privacy-modal-text": "When you use our app, we do not collect any of your personal information. The connection to your {{bookmaker}} account is made directly on their platform, and your credentials are neither stored nor processed by our system.",
        "modal-close-btn": "Close",

        // === Bookmaker Choice Page ===
        "choice-title": "Choose your bookmaker",
        "choice-text": "To continue, please choose your preferred platform.",
        "badge-recommended": "Recommended",
        "badge-popular": "Popular",
        "feature-reliability": "100% Reliable",
        "feature-activation": "Quick Activation",
        "feature-support": "24/7 Support",
        "cta-choose-1xbet": "Choose 1xBet",
        "cta-choose-melbet": "Choose Melbet",
        "cta-choose-888starz": "Choose 888Starz",
        "cta-choose-megapari": "Choose MegaPari",
        "cta-choose-betwinner": "Choose BetWinner",
        "info-card-important": "Important",
        "info-card-advice": "Tip",
        "info-card-security": "Security",
        "info-card-promo-required": "Required promo code: <strong class=\"promo-highlight\">HACKZZ1</strong>",
        "info-card-promo-warning": "Without this code, the app will not work",
        "footer-security-text": "Your data is secure and confidential",
        "hack-guarantee-message": "Both platforms are 100% reliable with our system.",
        "deposit-message": "<strong>💰 A deposit is required in your {{bookmaker}} account</strong> for the application to recognize your account and activate the best predictions. Register with the promo code <strong>HACKZZ1</strong> to activate the hack.",
        "deposit-notice": "💰 A deposit is required in your {{bookmaker}} account for the application to recognize your account and activate the best predictions.",
        "welcome-deposit-notice": "<strong>💰 A deposit is required in your {{bookmaker}} account</strong> for the application to recognize your account and activate the best predictions.",
        "warning-deposit-title": "Deposit Required",
        "warning-deposit-text": "<strong>A deposit is required in your {{bookmaker}} account</strong> for the application to recognize your account and activate the best predictions.",

        // === Index / Welcome Page ===
        "welcome-title": "Welcome",
        "welcome-text-1": "⚠️ IMPORTANT – REGISTRATION REQUIRED WITH PROMO CODE: HACKZZ1",
        "welcome-description": "To use the application and receive accurate predictions, you must create your <strong>{{bookmaker}}</strong> account with the promo code: <span class=\"promo-code-highlight\">HACKZZ1</span>. Without this code, the app will not activate and cannot connect to your account, so no predictions will be available.",
        "welcome-text-note": "📌 Reminder: The app is designed to work only with accounts created using the promo code HACKZZ1. Any other registration method will make access impossible.",
        "security-password-note": "NB: The password must never be the same as your {{bookmaker}} password",
        "start-game-button": "Start playing",

        // === Video Tutorial ===
        "video-tutorial-button": "📺 Watch Video Tutorial",
        "video-modal-title": "Usage Tutorial",
        "video-loading": "Loading video...",
        "video-tutorial-description": "Watch our complete tutorial on Facebook",
        "video-fallback-text": "The video cannot be loaded directly.",
        "video-watch-on-facebook": "Watch on Facebook",

        // === Chatbot ===
        "chatbot-title": "AI Assistant",
        "chatbot-status-online": "Online",
        "chatbot-placeholder": "Type your message...",
        "chatbot-welcome": "👋 Hello! I'm your AI assistant. How can I help you today?",
        "chatbot-quick-usage": "📱 Usage",
        "chatbot-quick-predictions": "🎯 Predictions",
        "chatbot-quick-promo": "🎁 Promo code",

        // === Game ===
        "game-instruction": "Click on the first odd to start revealing your destiny, going up.",
        "game-over-instruction": "Restart game",
        "system-status": "System active",
        "precision": "Precision",
        "games-played": "Games played",

        // === Blocked Account ===
        "blocked-account-title": "Inactive account",
        "blocked-account-message": "The system has detected that the ID you used was not created with the promo code: HACKZZ1. To activate the app and get accurate predictions, you must create a new {{bookmaker}} account using the promo code: HACKZZ1.",

        // === Warning Modal ===
        "warning-modal-title": "⚠️ Important Reminder",
        "warning-promo-title": "HACKZZ1 Promo Code Required",
        "warning-promo-text": "Predictions will be <strong>INCORRECT</strong> if you did not use the promo code <span class=\"highlight-code\">HACKZZ1</span> when registering with <strong>{{bookmaker}}</strong>.",
        "warning-strategy-title": "Optimal Profit Strategy",
        "warning-strategy-intro": "To maximize your profits and minimize risks:",
        "warning-strategy-limit": "Limit your winnings to <span class=\"highlight-cote\">x6.71</span> odds",
        "warning-strategy-withdraw": "Withdraw your winnings regularly",
        "warning-strategy-never": "Never exceed <span class=\"highlight-cote\">x6.71</span> to stay in the safe zone",
        "warning-footer-note": "💡 This reminder will appear for your first 4 games",
        "warning-modal-button": "I Understand",

        // === PWA Installation ===
        "install-app-title": "Install App",
        "install-app-description": "Add this app to your home screen for quick access",
        "install-btn": "Install",
        "dismiss-btn": "Later",

        // === Navigation ===
        "back-to-home": "Back to home",
        "logout": "Logout",

        // === Error Messages ===
        "success-login": "Login successful!",
        "success-registration": "Registration successful! Redirecting...",
        "error-login": "Login failed. Please check your ID and password.",
        "error-registration": "Registration failed. The ID may already exist or the passwords do not match.",
        "error-identifiant-empty": "The ID is empty",
        "error-identifiant-format": "The ID must be between 10 and 12 digits.",
        "error-password-empty": "The password is empty.",
        "error-password-length": "The password must be between 6 and 12 characters.",
        "error-password-match": "The passwords do not match.",
        "error-privacy-not-accepted": "Please accept the privacy policy.",
        "error-identifiant-taken": "This ID already exists for {{bookmaker}}.",
        "error-generic": "An error has occurred. Please try again.",

        // === Misc ===
        "form-title": "HACKZZ1 - Crash Predictions",
        "option-1xbet": "1xBet",
        "option-melbet": "Melbet",
        "option-888starz": "888Starz",
        "option-megapari": "MegaPari",
        "option-betwinner": "BetWinner"
    },

    // ========================================
    // ESPAGNOL
    // ========================================
    "es": {
        // === Autenticación ===
        "show-login": "Iniciar sesión",
        "show-signup": "Registrarse",
        "promo-code-title": "Código promocional: HACKZZ1",
        "promo-code-text": "Para que la aplicación funcione correctamente, debe usar el código promocional: HACKZZ1 durante su registro completo o por teléfono. Este código garantiza que su cuenta sea compatible con las funciones de la aplicación. (Nota: La contraseña nunca debe ser la misma que su contraseña de {{bookmaker}}) ⚠️ No compatible con cuentas creadas en 1 clic.",
        "login-id-label": "ID de {{bookmaker}}",
        "login-id-placeholder": "Ingrese su ID",
        "password-label": "Contraseña",
        "password-placeholder": "Ingrese su contraseña",
        "login-btn": "Iniciar sesión",
        "signup-link-text": "Crear una cuenta en {{bookmaker}}",
        "signup-id-label": "ID de {{bookmaker}}",
        "signup-id-placeholder": "Ingrese un ID de {{bookmaker}}",
        "confirm-password-label": "Confirmar contraseña",
        "confirm-password-placeholder": "Confirme su contraseña",
        "privacy-checkbox-label": "He leído la ",
        "privacy-link-text": "política de privacidad",
        "signup-btn": "Registrarse",
        "privacy-modal-title": "Política de Privacidad",
        "privacy-modal-text": "Cuando usa nuestra aplicación, no recopilamos ninguna de su información personal. La conexión a su cuenta de {{bookmaker}} se realiza directamente en su plataforma.",
        "modal-close-btn": "Cerrar",

        // === Página de Elección de Bookmaker ===
        "choice-title": "Elija su bookmaker",
        "choice-text": "Para continuar, elija su plataforma preferida.",
        "badge-recommended": "Recomendado",
        "badge-popular": "Popular",
        "feature-reliability": "100% Confiable",
        "feature-activation": "Activación Rápida",
        "feature-support": "Soporte 24/7",
        "cta-choose-1xbet": "Elegir 1xBet",
        "cta-choose-melbet": "Elegir Melbet",
        "cta-choose-888starz": "Elegir 888Starz",
        "cta-choose-megapari": "Elegir MegaPari",
        "cta-choose-betwinner": "Elegir BetWinner",
        "info-card-important": "Importante",
        "info-card-advice": "Consejo",
        "info-card-security": "Seguridad",
        "info-card-promo-required": "Código promocional obligatorio: <strong class=\"promo-highlight\">HACKZZ1</strong>",
        "info-card-promo-warning": "Sin este código, la aplicación no funcionará",
        "footer-security-text": "Sus datos están seguros y son confidenciales",
        "hack-guarantee-message": "Ambas plataformas son 100% confiables con nuestro sistema.",
        "deposit-message": "<strong>💰 Se requiere un depósito en su cuenta {{bookmaker}}</strong> para que la aplicación reconozca su cuenta y active las mejores predicciones. Regístrese con el código promocional <strong>HACKZZ1</strong> para activar el hack.",
        "deposit-notice": "💰 Se requiere un depósito en su cuenta {{bookmaker}} para que la aplicación reconozca su cuenta y active las mejores predicciones.",
        "welcome-deposit-notice": "<strong>💰 Se requiere un depósito en su cuenta {{bookmaker}}</strong> para que la aplicación reconozca su cuenta y active las mejores predicciones.",
        "warning-deposit-title": "Depósito Obligatorio",
        "warning-deposit-text": "<strong>Se requiere un depósito en su cuenta {{bookmaker}}</strong> para que la aplicación reconozca su cuenta y active las mejores predicciones.",

        // === Página de Índice / Bienvenida ===
        "welcome-title": "Bienvenido",
        "welcome-text-1": "⚠️ IMPORTANTE – REGISTRO OBLIGATORIO CON CÓDIGO PROMOCIONAL: HACKZZ1",
        "welcome-description": "Para usar la aplicación y recibir predicciones precisas, debe crear su cuenta de <strong>{{bookmaker}}</strong> con el código promocional: <span class=\"promo-code-highlight\">HACKZZ1</span>. Sin este código, la aplicación no se activará y no podrá conectarse a su cuenta, por lo que no habrá predicciones disponibles.",
        "welcome-text-note": "📌 Recordatorio: La aplicación está diseñada para funcionar solo con cuentas creadas usando el código promocional HACKZZ1. Cualquier otro método de registro hará imposible el acceso.",
        "security-password-note": "NB: La contraseña nunca debe ser la misma que la de {{bookmaker}}",
        "start-game-button": "Comenzar a jugar",

        // === Video Tutorial ===
        "video-tutorial-button": "📺 Ver tutorial en vídeo",
        "video-modal-title": "Tutorial de uso",
        "video-loading": "Cargando vídeo...",
        "video-tutorial-description": "Mira nuestro tutorial completo en Facebook",
        "video-fallback-text": "El vídeo no se puede cargar directamente.",
        "video-watch-on-facebook": "Ver en Facebook",

        // === Chatbot ===
        "chatbot-title": "Asistente IA",
        "chatbot-status-online": "En línea",
        "chatbot-placeholder": "Escribe tu mensaje...",
        "chatbot-welcome": "👋 ¡Hola! Soy tu asistente de IA. ¿Cómo puedo ayudarte hoy?",
        "chatbot-quick-usage": "📱 Uso",
        "chatbot-quick-predictions": "🎯 Predicciones",
        "chatbot-quick-promo": "🎁 Código promo",

        // === Juego ===
        "game-instruction": "Haz clic en la primera cuota para comenzar a revelar tu destino, subiendo.",
        "game-over-instruction": "Reiniciar juego",
        "system-status": "Sistema activo",
        "precision": "Precisión",
        "games-played": "Partidas jugadas",

        // === Cuenta Bloqueada ===
        "blocked-account-title": "Cuenta inactiva",
        "blocked-account-message": "El sistema ha detectado que el ID que usó no fue creado con el código promocional: HACKZZ1. Para activar la aplicación, debe crear una nueva cuenta de {{bookmaker}} usando el código promocional: HACKZZ1.",

        // === Modal de Advertencia ===
        "warning-modal-title": "⚠️ Recordatorio Importante",
        "warning-promo-title": "Código Promocional HACKZZ1 Requerido",
        "warning-promo-text": "Las predicciones serán <strong>INCORRECTAS</strong> si no usó el código promocional <span class=\"highlight-code\">HACKZZ1</span> al registrarse en <strong>{{bookmaker}}</strong>.",
        "warning-strategy-title": "Estrategia de Ganancias Óptima",
        "warning-strategy-intro": "Para maximizar sus ganancias y minimizar riesgos:",
        "warning-strategy-limit": "Limite sus ganancias a la cuota <span class=\"highlight-cote\">x6.71</span>",
        "warning-strategy-withdraw": "Retire sus ganancias regularmente",
        "warning-strategy-never": "Nunca exceda <span class=\"highlight-cote\">x6.71</span> para mantenerse en la zona segura",
        "warning-footer-note": "💡 Este recordatorio aparecerá en sus primeras 4 partidas",
        "warning-modal-button": "Entendido",

        // === Instalación PWA ===
        "install-app-title": "Instalar aplicación",
        "install-app-description": "Agregue esta app a su pantalla de inicio para acceso rápido",
        "install-btn": "Instalar",
        "dismiss-btn": "Más tarde",

        // === Navegación ===
        "back-to-home": "Volver al inicio",
        "logout": "Cerrar sesión",

        // === Mensajes de Error ===
        "success-login": "¡Inicio de sesión exitoso!",
        "success-registration": "¡Registro exitoso! Redirigiendo...",
        "error-login": "Inicio de sesión fallido. Por favor verifique su ID y contraseña.",
        "error-registration": "Registro fallido. El ID puede ya existir o las contraseñas no coinciden.",
        "error-identifiant-empty": "El ID está vacío",
        "error-identifiant-format": "El ID debe tener entre 10 y 12 dígitos.",
        "error-password-empty": "La contraseña está vacía.",
        "error-password-length": "La contraseña debe tener entre 6 y 12 caracteres.",
        "error-password-match": "Las contraseñas no coinciden.",
        "error-privacy-not-accepted": "Por favor acepte la política de privacidad.",
        "error-identifiant-taken": "Este ID ya existe para {{bookmaker}}.",
        "error-generic": "Ha ocurrido un error. Por favor intente de nuevo.",

        // === Misc ===
        "form-title": "HACKZZ1 - Predicciones Crash",
        "option-1xbet": "1xBet",
        "option-melbet": "Melbet",
        "option-888starz": "888Starz",
        "option-megapari": "MegaPari",
        "option-betwinner": "BetWinner"
    },

    // ========================================
    // PORTUGAIS
    // ========================================
    "pt": {
        // === Autenticação ===
        "show-login": "Entrar",
        "show-signup": "Cadastrar",
        "promo-code-title": "Código promocional: HACKZZ1",
        "promo-code-text": "Para que o aplicativo funcione corretamente, você deve usar o código promocional: HACKZZ1 durante seu registro completo ou por telefone. Este código garante que sua conta seja compatível com os recursos do aplicativo. (Nota: A senha nunca deve ser a mesma que sua senha do {{bookmaker}}) ⚠️ Não compatível com contas criadas em 1 clique.",
        "login-id-label": "ID do {{bookmaker}}",
        "login-id-placeholder": "Digite seu ID",
        "password-label": "Senha",
        "password-placeholder": "Digite sua senha",
        "login-btn": "Entrar",
        "signup-link-text": "Criar uma conta no {{bookmaker}}",
        "signup-id-label": "ID do {{bookmaker}}",
        "signup-id-placeholder": "Digite um ID do {{bookmaker}}",
        "confirm-password-label": "Confirmar senha",
        "confirm-password-placeholder": "Confirme sua senha",
        "privacy-checkbox-label": "Eu li a ",
        "privacy-link-text": "política de privacidade",
        "signup-btn": "Cadastrar",
        "privacy-modal-title": "Política de Privacidade",
        "privacy-modal-text": "Quando você usa nosso aplicativo, não coletamos nenhuma de suas informações pessoais. A conexão com sua conta do {{bookmaker}} é feita diretamente em sua plataforma.",
        "modal-close-btn": "Fechar",

        // === Página de Escolha do Bookmaker ===
        "choice-title": "Escolha seu bookmaker",
        "choice-text": "Para continuar, escolha sua plataforma preferida.",
        "badge-recommended": "Recomendado",
        "badge-popular": "Popular",
        "feature-reliability": "100% Confiável",
        "feature-activation": "Ativação Rápida",
        "feature-support": "Suporte 24/7",
        "cta-choose-1xbet": "Escolher 1xBet",
        "cta-choose-melbet": "Escolher Melbet",
        "cta-choose-888starz": "Escolher 888Starz",
        "cta-choose-megapari": "Escolher MegaPari",
        "cta-choose-betwinner": "Escolher BetWinner",
        "info-card-important": "Importante",
        "info-card-advice": "Dica",
        "info-card-security": "Segurança",
        "info-card-promo-required": "Código promocional obrigatório: <strong class=\"promo-highlight\">HACKZZ1</strong>",
        "info-card-promo-warning": "Sem este código, o aplicativo não funcionará",
        "footer-security-text": "Seus dados estão seguros e confidenciais",
        "hack-guarantee-message": "Ambas as plataformas são 100% confiáveis com nosso sistema.",
        "deposit-message": "<strong>💰 Um depósito é obrigatório na sua conta {{bookmaker}}</strong> para que o aplicativo reconheça sua conta e ative as melhores previsões. Registre-se com o código promocional <strong>HACKZZ1</strong> para ativar o hack.",
        "deposit-notice": "💰 Um depósito é obrigatório na sua conta {{bookmaker}} para que o aplicativo reconheça sua conta e ative as melhores previsões.",
        "welcome-deposit-notice": "<strong>💰 Um depósito é obrigatório na sua conta {{bookmaker}}</strong> para que o aplicativo reconheça sua conta e ative as melhores previsões.",
        "warning-deposit-title": "Depósito Obrigatório",
        "warning-deposit-text": "<strong>Um depósito é obrigatório na sua conta {{bookmaker}}</strong> para que o aplicativo reconheça sua conta e ative as melhores previsões.",

        // === Página de Índice / Boas-vindas ===
        "welcome-title": "Bem-vindo",
        "welcome-text-1": "⚠️ IMPORTANTE – REGISTRO OBRIGATÓRIO COM CÓDIGO PROMOCIONAL: HACKZZ1",
        "welcome-description": "Para usar o aplicativo e receber previsões precisas, você deve criar sua conta do <strong>{{bookmaker}}</strong> com o código promocional: <span class=\"promo-code-highlight\">HACKZZ1</span>. Sem este código, o aplicativo não será ativado e não poderá se conectar à sua conta, portanto, nenhuma previsão estará disponível.",
        "welcome-text-note": "📌 Lembrete: O aplicativo foi projetado para funcionar apenas com contas criadas usando o código promocional HACKZZ1. Qualquer outro método de registro tornará o acesso impossível.",
        "security-password-note": "NB: A senha nunca deve ser a mesma que a do {{bookmaker}}",
        "start-game-button": "Começar a jogar",

        // === Tutorial em Vídeo ===
        "video-tutorial-button": "📺 Ver tutorial em vídeo",
        "video-modal-title": "Tutorial de uso",
        "video-loading": "Carregando vídeo...",
        "video-tutorial-description": "Assista nosso tutorial completo no Facebook",
        "video-fallback-text": "O vídeo não pode ser carregado diretamente.",
        "video-watch-on-facebook": "Ver no Facebook",

        // === Chatbot ===
        "chatbot-title": "Assistente IA",
        "chatbot-status-online": "Online",
        "chatbot-placeholder": "Digite sua mensagem...",
        "chatbot-welcome": "👋 Olá! Sou seu assistente de IA. Como posso ajudá-lo hoje?",
        "chatbot-quick-usage": "📱 Uso",
        "chatbot-quick-predictions": "🎯 Previsões",
        "chatbot-quick-promo": "🎁 Código promo",

        // === Jogo ===
        "game-instruction": "Clique na primeira odd para começar a revelar seu destino, subindo.",
        "game-over-instruction": "Reiniciar jogo",
        "system-status": "Sistema ativo",
        "precision": "Precisão",
        "games-played": "Jogos jogados",

        // === Conta Bloqueada ===
        "blocked-account-title": "Conta inativa",
        "blocked-account-message": "O sistema detectou que o ID que você usou não foi criado com o código promocional: HACKZZ1. Para ativar o aplicativo, você deve criar uma nova conta do {{bookmaker}} usando o código promocional: HACKZZ1.",

        // === Modal de Aviso ===
        "warning-modal-title": "⚠️ Lembrete Importante",
        "warning-promo-title": "Código Promocional HACKZZ1 Necessário",
        "warning-promo-text": "As previsões estarão <strong>INCORRETAS</strong> se você não usou o código promocional <span class=\"highlight-code\">HACKZZ1</span> ao se registrar no <strong>{{bookmaker}}</strong>.",
        "warning-strategy-title": "Estratégia de Lucro Ideal",
        "warning-strategy-intro": "Para maximizar seus lucros e minimizar riscos:",
        "warning-strategy-limit": "Limite seus ganhos à odd <span class=\"highlight-cote\">x6.71</span>",
        "warning-strategy-withdraw": "Retire seus ganhos regularmente",
        "warning-strategy-never": "Nunca exceda <span class=\"highlight-cote\">x6.71</span> para permanecer na zona segura",
        "warning-footer-note": "💡 Este lembrete aparecerá em seus primeiros 4 jogos",
        "warning-modal-button": "Entendi",

        // === Instalação PWA ===
        "install-app-title": "Instalar aplicativo",
        "install-app-description": "Adicione este app à sua tela inicial para acesso rápido",
        "install-btn": "Instalar",
        "dismiss-btn": "Mais tarde",

        // === Navegação ===
        "back-to-home": "Voltar ao início",
        "logout": "Sair",

        // === Mensagens de Erro ===
        "success-login": "Login bem-sucedido!",
        "success-registration": "Registro bem-sucedido! Redirecionando...",
        "error-login": "Falha no login. Por favor, verifique seu ID e senha.",
        "error-registration": "Falha no registro. O ID pode já existir ou as senhas não coincidem.",
        "error-identifiant-empty": "O ID está vazio",
        "error-identifiant-format": "O ID deve ter entre 10 e 12 dígitos.",
        "error-password-empty": "A senha está vazia.",
        "error-password-length": "A senha deve ter entre 6 e 12 caracteres.",
        "error-password-match": "As senhas não coincidem.",
        "error-privacy-not-accepted": "Por favor, aceite a política de privacidade.",
        "error-identifiant-taken": "Este ID já existe para {{bookmaker}}.",
        "error-generic": "Ocorreu um erro. Por favor, tente novamente.",

        // === Misc ===
        "form-title": "HACKZZ1 - Previsões Crash",
        "option-1xbet": "1xBet",
        "option-melbet": "Melbet",
        "option-888starz": "888Starz",
        "option-megapari": "MegaPari",
        "option-betwinner": "BetWinner"
    },

    // ========================================
    // ARABE
    // ========================================
    "ar": {
        // === المصادقة ===
        "show-login": "تسجيل الدخول",
        "show-signup": "التسجيل",
        "promo-code-title": "رمز ترويجي: HACKZZ1",
        "promo-code-text": "لكي يعمل التطبيق بشكل صحيح، يجب عليك استخدام الرمز الترويجي: HACKZZ1 أثناء التسجيل الكامل أو عبر الهاتف. يضمن هذا الرمز أن حسابك متوافق مع ميزات التطبيق. (ملاحظة: يجب ألا تكون كلمة المرور هي نفسها كلمة مرور {{bookmaker}}) ⚠️ غير متوافق مع الحسابات التي تم إنشاؤها بنقرة واحدة.",
        "login-id-label": "معرف {{bookmaker}}",
        "login-id-placeholder": "أدخل معرفك",
        "password-label": "كلمة المرور",
        "password-placeholder": "أدخل كلمة المرور",
        "login-btn": "تسجيل الدخول",
        "signup-link-text": "إنشاء حساب على {{bookmaker}}",
        "signup-id-label": "معرف {{bookmaker}}",
        "signup-id-placeholder": "أدخل معرف {{bookmaker}}",
        "confirm-password-label": "تأكيد كلمة المرور",
        "confirm-password-placeholder": "أكد كلمة المرور",
        "privacy-checkbox-label": "لقد قرأت ",
        "privacy-link-text": "سياسة الخصوصية",
        "signup-btn": "التسجيل",
        "privacy-modal-title": "سياسة الخصوصية",
        "privacy-modal-text": "عند استخدام تطبيقنا، لا نجمع أي من معلوماتك الشخصية. يتم الاتصال بحساب {{bookmaker}} الخاص بك مباشرة على منصتهم.",
        "modal-close-btn": "إغلاق",

        // === صفحة اختيار الوكيل ===
        "choice-title": "اختر وكيل المراهنات الخاص بك",
        "choice-text": "للمتابعة، يرجى اختيار منصتك المفضلة.",
        "badge-recommended": "موصى به",
        "badge-popular": "شائع",
        "feature-reliability": "موثوقية 100%",
        "feature-activation": "تنشيط سريع",
        "feature-support": "دعم 24/7",
        "cta-choose-1xbet": "اختر 1xBet",
        "cta-choose-melbet": "اختر Melbet",
        "cta-choose-888starz": "اختر 888Starz",
        "cta-choose-megapari": "اختر MegaPari",
        "cta-choose-betwinner": "اختر BetWinner",
        "info-card-important": "مهم",
        "info-card-advice": "نصيحة",
        "info-card-security": "أمان",
        "info-card-promo-required": "رمز ترويجي إلزامي: <strong class=\"promo-highlight\">HACKZZ1</strong>",
        "info-card-promo-warning": "بدون هذا الرمز، لن يعمل التطبيق",
        "footer-security-text": "بياناتك آمنة وسرية",
        "hack-guarantee-message": "كلا المنصتين موثوقتان 100% مع نظامنا.",
        "deposit-message": "<strong>💰 الإيداع إلزامي في حسابك {{bookmaker}}</strong> حتى يتعرف التطبيق على حسابك وينشط أفضل التوقعات. سجل باستخدام الرمز الترويجي <strong>HACKZZ1</strong> لتفعيل الاختراق.",
        "deposit-notice": "💰 الإيداع إلزامي في حسابك {{bookmaker}} حتى يتعرف التطبيق على حسابك وينشط أفضل التوقعات.",
        "welcome-deposit-notice": "<strong>💰 الإيداع إلزامي في حسابك {{bookmaker}}</strong> حتى يتعرف التطبيق على حسابك وينشط أفضل التوقعات.",
        "warning-deposit-title": "الإيداع مطلوب",
        "warning-deposit-text": "<strong>الإيداع إلزامي في حسابك {{bookmaker}}</strong> حتى يتعرف التطبيق على حسابك وينشط أفضل التوقعات.",

        // === صفحة الفهرس / الترحيب ===
        "welcome-title": "مرحبا",
        "welcome-text-1": "⚠️ مهم – التسجيل إلزامي بالرمز الترويجي: HACKZZ1",
        "welcome-description": "لاستخدام التطبيق والحصول على تنبؤات دقيقة، يجب عليك إنشاء حساب <strong>{{bookmaker}}</strong> الخاص بك باستخدام الرمز الترويجي: <span class=\"promo-code-highlight\">HACKZZ1</span>. بدون هذا الرمز، لن ينشط التطبيق ولن يتمكن من الاتصال بحسابك، لذا لن تكون هناك تنبؤات متاحة.",
        "welcome-text-note": "📌 تذكير: تم تصميم التطبيق للعمل فقط مع الحسابات التي تم إنشاؤها باستخدام الرمز الترويجي HACKZZ1. أي طريقة تسجيل أخرى ستجعل الوصول مستحيلاً.",
        "security-password-note": "ملاحظة: يجب ألا تكون كلمة المرور هي نفسها كلمة مرور {{bookmaker}} أبدًا",
        "start-game-button": "ابدأ اللعب",

        // === فيديو تعليمي ===
        "video-tutorial-button": "📺 مشاهدة الفيديو التعليمي",
        "video-modal-title": "البرنامج التعليمي",
        "video-loading": "تحميل الفيديو...",
        "video-tutorial-description": "شاهد البرنامج التعليمي الكامل على فيسبوك",
        "video-fallback-text": "لا يمكن تحميل الفيديو مباشرة.",
        "video-watch-on-facebook": "شاهد على فيسبوك",

        // === الدردشة الآلية ===
        "chatbot-title": "مساعد الذكاء الاصطناعي",
        "chatbot-status-online": "متصل",
        "chatbot-placeholder": "اكتب رسالتك...",
        "chatbot-welcome": "👋 مرحبًا! أنا مساعدك الذكي. كيف يمكنني مساعدتك اليوم؟",
        "chatbot-quick-usage": "📱 الاستخدام",
        "chatbot-quick-predictions": "🎯 التنبؤات",
        "chatbot-quick-promo": "🎁 رمز ترويجي",

        // === اللعبة ===
        "game-instruction": "انقر على أول احتمال لبدء الكشف عن مصيرك، صعودًا.",
        "game-over-instruction": "إعادة اللعبة",
        "system-status": "النظام نشط",
        "precision": "الدقة",
        "games-played": "الألعاب التي لعبت",

        // === الحساب المحظور ===
        "blocked-account-title": "حساب غير نشط",
        "blocked-account-message": "اكتشف النظام أن المعرف الذي استخدمته لم يتم إنشاؤه بالرمز الترويجي: HACKZZ1. لتفعيل التطبيق، يجب عليك إنشاء حساب {{bookmaker}} جديد باستخدام الرمز الترويجي: HACKZZ1.",

        // === نافذة التحذير ===
        "warning-modal-title": "⚠️ تذكير مهم",
        "warning-promo-title": "الرمز الترويجي HACKZZ1 مطلوب",
        "warning-promo-text": "ستكون التنبؤات <strong>غير صحيحة</strong> إذا لم تستخدم الرمز الترويجي <span class=\"highlight-code\">HACKZZ1</span> عند التسجيل في <strong>{{bookmaker}}</strong>.",
        "warning-strategy-title": "استراتيجية الربح المثلى",
        "warning-strategy-intro": "لتعظيم أرباحك وتقليل المخاطر:",
        "warning-strategy-limit": "حدد أرباحك عند احتمال <span class=\"highlight-cote\">x6.71</span>",
        "warning-strategy-withdraw": "اسحب أرباحك بانتظام",
        "warning-strategy-never": "لا تتجاوز أبدًا <span class=\"highlight-cote\">x6.71</span> للبقاء في المنطقة الآمنة",
        "warning-footer-note": "💡 سيظهر هذا التذكير في أول 4 ألعاب لك",
        "warning-modal-button": "فهمت",

        // === تثبيت PWA ===
        "install-app-title": "تثبيت التطبيق",
        "install-app-description": "أضف هذا التطبيق إلى شاشتك الرئيسية للوصول السريع",
        "install-btn": "تثبيت",
        "dismiss-btn": "لاحقًا",

        // === التنقل ===
        "back-to-home": "العودة للرئيسية",
        "logout": "تسجيل الخروج",

        // === رسائل الخطأ ===
        "success-login": "تم تسجيل الدخول بنجاح!",
        "success-registration": "تم التسجيل بنجاح! جاري إعادة التوجيه...",
        "error-login": "فشل تسجيل الدخول. يرجى التحقق من المعرف وكلمة المرور.",
        "error-registration": "فشل التسجيل. قد يكون المعرف موجودًا بالفعل أو كلمات المرور غير متطابقة.",
        "error-identifiant-empty": "المعرف فارغ",
        "error-identifiant-format": "يجب أن يكون المعرف بين 10 و 12 رقمًا.",
        "error-password-empty": "كلمة المرور فارغة.",
        "error-password-length": "يجب أن تكون كلمة المرور بين 6 و 12 حرفًا.",
        "error-password-match": "كلمات المرور غير متطابقة.",
        "error-privacy-not-accepted": "يرجى قبول سياسة الخصوصية.",
        "error-identifiant-taken": "هذا المعرف موجود بالفعل لـ {{bookmaker}}.",
        "error-generic": "حدث خطأ. يرجى المحاولة مرة أخرى.",

        // === متنوع ===
        "form-title": "HACKZZ1 - تنبؤات كراش",
        "option-1xbet": "1xBet",
        "option-melbet": "Melbet",
        "option-888starz": "888Starz",
        "option-megapari": "MegaPari",
        "option-betwinner": "BetWinner"
    },

    // ========================================
    // CHINOIS
    // ========================================
    "zh": {
        // === 认证 ===
        "show-login": "登录",
        "show-signup": "注册",
        "promo-code-title": "促销代码: HACKZZ1",
        "promo-code-text": "为了使应用程序正常工作,您必须在完整注册或电话注册期间使用促销代码: HACKZZ1。此代码确保您的帐户与应用程序的功能兼容。(注意:密码绝不能与您的{{bookmaker}}密码相同)⚠️ 与一键创建的帐户不兼容。",
        "login-id-label": "{{bookmaker}} ID",
        "login-id-placeholder": "输入您的ID",
        "password-label": "密码",
        "password-placeholder": "输入您的密码",
        "login-btn": "登录",
        "signup-link-text": "在{{bookmaker}}上创建帐户",
        "signup-id-label": "{{bookmaker}} ID",
        "signup-id-placeholder": "输入{{bookmaker}} ID",
        "confirm-password-label": "确认密码",
        "confirm-password-placeholder": "确认您的密码",
        "privacy-checkbox-label": "我已阅读",
        "privacy-link-text": "隐私政策",
        "signup-btn": "注册",
        "privacy-modal-title": "隐私政策",
        "privacy-modal-text": "当您使用我们的应用程序时,我们不会收集您的任何个人信息。与您的{{bookmaker}}帐户的连接直接在其平台上进行。",
        "modal-close-btn": "关闭",

        // === 选择博彩公司页面 ===
        "choice-title": "选择您的博彩公司",
        "choice-text": "要继续,请选择您喜欢的平台。",
        "badge-recommended": "推荐",
        "badge-popular": "热门",
        "feature-reliability": "100%可靠",
        "feature-activation": "快速激活",
        "feature-support": "24/7支持",
        "cta-choose-1xbet": "选择1xBet",
        "cta-choose-melbet": "选择Melbet",
        "info-card-important": "重要",
        "info-card-advice": "提示",
        "info-card-security": "安全",
        "info-card-promo-required": "必需促销代码: <strong class=\"promo-highlight\">HACKZZ1</strong>",
        "info-card-promo-warning": "没有此代码,应用将无法工作",
        "footer-security-text": "您的数据是安全和保密的",
        "hack-guarantee-message": "两个平台与我们的系统100%可靠。",
        "deposit-message": "<strong>💰 您的{{bookmaker}}账户必须存款</strong>，以便应用程序识别您的帐户并激活最佳预测。使用促销代码<strong>HACKZZ1</strong>注册以激活黑客。",
        "deposit-notice": "💰 您的{{bookmaker}}账户必须存款，以便应用程序识别您的帐户并激活最佳预测。",
        "welcome-deposit-notice": "<strong>💰 您的{{bookmaker}}账户必须存款</strong>，以便应用程序识别您的帐户并激活最佳预测。",
        "warning-deposit-title": "存款必需",
        "warning-deposit-text": "<strong>您的{{bookmaker}}账户必须存款</strong>，以便应用程序识别您的帐户并激活最佳预测。",

        // === 索引/欢迎页面 ===
        "welcome-title": "欢迎",
        "welcome-text-1": "⚠️ 重要 – 必须使用促销代码注册: HACKZZ1",
        "welcome-description": "要使用该应用程序并获得准确的预测,您必须使用促销代码创建您的<strong>{{bookmaker}}</strong>帐户:<span class=\"promo-code-highlight\">HACKZZ1</span>。没有此代码,应用程序将无法激活且无法连接到您的帐户,因此将没有可用的预测。",
        "welcome-text-note": "📌 提醒:该应用程序仅设计用于使用促销代码HACKZZ1创建的帐户。任何其他注册方法都将使访问变得不可能。",
        "security-password-note": "注意:密码绝不能与{{bookmaker}}密码相同",
        "start-game-button": "开始游戏",

        // === 视频教程 ===
        "video-tutorial-button": "📺 观看视频教程",
        "video-modal-title": "使用教程",
        "video-loading": "正在加载视频...",
        "video-tutorial-description": "在Facebook上观看我们的完整教程",
        "video-fallback-text": "视频无法直接加载。",
        "video-watch-on-facebook": "在Facebook上观看",

        // === 聊天机器人 ===
        "chatbot-title": "AI助手",
        "chatbot-status-online": "在线",
        "chatbot-placeholder": "输入您的消息...",
        "chatbot-welcome": "👋 你好!我是你的AI助手。今天我能帮你什么?",
        "chatbot-quick-usage": "📱 使用",
        "chatbot-quick-predictions": "🎯 预测",
        "chatbot-quick-promo": "🎁 促销代码",

        // === 游戏 ===
        "game-instruction": "点击第一个赔率开始揭示你的命运,向上。",
        "game-over-instruction": "重新开始游戏",
        "system-status": "系统活跃",
        "precision": "精度",
        "games-played": "已玩游戏",

        // === 被阻止的帐户 ===
        "blocked-account-title": "非活跃帐户",
        "blocked-account-message": "系统检测到您使用的ID不是使用促销代码: HACKZZ1创建的。要激活应用程序,您必须使用促销代码: HACKZZ1创建新的{{bookmaker}}帐户。",

        // === 警告模态 ===
        "warning-modal-title": "⚠️ 重要提醒",
        "warning-promo-title": "需要HACKZZ1促销代码",
        "warning-promo-text": "如果您在<strong>{{bookmaker}}</strong>注册时没有使用促销代码<span class=\"highlight-code\">HACKZZ1</span>,预测将是<strong>不正确的</strong>。",
        "warning-strategy-title": "最佳利润策略",
        "warning-strategy-intro": "为了最大化利润并最小化风险:",
        "warning-strategy-limit": "将您的收益限制在<span class=\"highlight-cote\">x6.71</span>赔率",
        "warning-strategy-withdraw": "定期提取您的收益",
        "warning-strategy-never": "永远不要超过<span class=\"highlight-cote\">x6.71</span>以保持在安全区域",
        "warning-footer-note": "💡 此提醒将在您的前4场游戏中出现",
        "warning-modal-button": "我明白了",

        // === PWA安装 ===
        "install-app-title": "安装应用",
        "install-app-description": "将此应用添加到主屏幕以快速访问",
        "install-btn": "安装",
        "dismiss-btn": "稍后",

        // === 导航 ===
        "back-to-home": "返回首页",
        "logout": "退出",

        // === 错误消息 ===
        "success-login": "登录成功!",
        "success-registration": "注册成功!正在重定向...",
        "error-login": "登录失败。请检查您的ID和密码。",
        "error-registration": "注册失败。ID可能已存在或密码不匹配。",
        "error-identifiant-empty": "ID为空",
        "error-identifiant-format": "ID必须在10到12位数字之间。",
        "error-password-empty": "密码为空。",
        "error-password-length": "密码必须在6到12个字符之间。",
        "error-password-match": "密码不匹配。",
        "error-privacy-not-accepted": "请接受隐私政策。",
        "error-identifiant-taken": "此ID已存在于{{bookmaker}}。",
        "error-generic": "发生错误。请重试。",

        // === 杂项 ===
        "form-title": "HACKZZ1 - 崩盘预测",
        "option-1xbet": "1xBet",
        "option-melbet": "Melbet",
        "option-888starz": "888Starz",
        "option-megapari": "MegaPari",
        "option-betwinner": "BetWinner"
    },

    // ========================================
    // RUSSE
    // ========================================
    "ru": {
        // === Аутентификация ===
        "show-login": "Войти",
        "show-signup": "Зарегистрироваться",
        "promo-code-title": "Промокод: HACKZZ1",
        "promo-code-text": "Для корректной работы приложения вы должны использовать промокод: HACKZZ1 при полной регистрации или регистрации по телефону. Этот код гарантирует совместимость вашего аккаунта с функциями приложения. (Примечание: Пароль никогда не должен совпадать с вашим паролем {{bookmaker}}) ⚠️ Не совместимо с аккаунтами, созданными в 1 клик.",
        "login-id-label": "ID {{bookmaker}}",
        "login-id-placeholder": "Введите ваш ID",
        "password-label": "Пароль",
        "password-placeholder": "Введите ваш пароль",
        "login-btn": "Войти",
        "signup-link-text": "Создать аккаунт на {{bookmaker}}",
        "signup-id-label": "ID {{bookmaker}}",
        "signup-id-placeholder": "Введите ID {{bookmaker}}",
        "confirm-password-label": "Подтвердите пароль",
        "confirm-password-placeholder": "Подтвердите ваш пароль",
        "privacy-checkbox-label": "Я прочитал ",
        "privacy-link-text": "политику конфиденциальности",
        "signup-btn": "Зарегистрироваться",
        "privacy-modal-title": "Политика конфиденциальности",
        "privacy-modal-text": "При использовании нашего приложения мы не собираем вашу личную информацию. Подключение к вашему аккаунту {{bookmaker}} осуществляется напрямую на их платформе.",
        "modal-close-btn": "Закрыть",

        // === Страница выбора букмекера ===
        "choice-title": "Выберите вашего букмекера",
        "choice-text": "Для продолжения выберите предпочитаемую платформу.",
        "badge-recommended": "Рекомендуется",
        "badge-popular": "Популярно",
        "feature-reliability": "100% Надежность",
        "feature-activation": "Быстрая Активация",
        "feature-support": "Поддержка 24/7",
        "cta-choose-1xbet": "Выбрать 1xBet",
        "cta-choose-melbet": "Выбрать Melbet",
        "info-card-important": "Важно",
        "info-card-advice": "Совет",
        "info-card-security": "Безопасность",
        "info-card-promo-required": "Обязательный промокод: <strong class=\"promo-highlight\">HACKZZ1</strong>",
        "info-card-promo-warning": "Без этого кода приложение не будет работать",
        "footer-security-text": "Ваши данные защищены и конфиденциальны",
        "hack-guarantee-message": "Обе платформы на 100% надежны с нашей системой.",
        "deposit-message": "<strong>💰 Депозит обязателен на вашем счете {{bookmaker}}</strong> для того, чтобы приложение распознало ваш аккаунт и активировало лучшие прогнозы. Зарегистрируйтесь с промокодом <strong>HACKZZ1</strong> для активации хака.",
        "deposit-notice": "💰 Депозит обязателен на вашем счете {{bookmaker}} для того, чтобы приложение распознало ваш аккаунт и активировало лучшие прогнозы.",
        "welcome-deposit-notice": "<strong>💰 Депозит обязателен на вашем счете {{bookmaker}}</strong> для того, чтобы приложение распознало ваш аккаунт и активировало лучшие прогнозы.",
        "warning-deposit-title": "Депозит обязателен",
        "warning-deposit-text": "<strong>Депозит обязателен на вашем счете {{bookmaker}}</strong> для того, чтобы приложение распознало ваш аккаунт и активировало лучшие прогнозы.",

        // === Страница индекса / приветствия ===
        "welcome-title": "Добро пожаловать",
        "welcome-text-1": "⚠️ ВАЖНО – ОБЯЗАТЕЛЬНАЯ РЕГИСТРАЦИЯ С ПРОМОКОДОМ: HACKZZ1",
        "welcome-description": "Чтобы использовать приложение и получать точные прогнозы, вы должны создать свою учетную запись <strong>{{bookmaker}}</strong> с промокодом: <span class=\"promo-code-highlight\">HACKZZ1</span>. Без этого кода приложение не активируется и не сможет подключиться к вашей учетной записи, поэтому прогнозы будут недоступны.",
        "welcome-text-note": "📌 Напоминание: Приложение предназначено для работы только с учетными записями, созданными с использованием промокода HACKZZ1. Любой другой способ регистрации сделает доступ невозможным.",
        "security-password-note": "Примечание: Пароль ни в коем случае не должен совпадать с паролем {{bookmaker}}",
        "start-game-button": "Начать играть",

        // === Видеоурок ===
        "video-tutorial-button": "📺 Смотреть видеоурок",
        "video-modal-title": "Учебное пособие",
        "video-loading": "Загрузка видео...",
        "video-tutorial-description": "Смотрите наш полный урок на Facebook",
        "video-fallback-text": "Видео не может быть загружено напрямую.",
        "video-watch-on-facebook": "Смотреть на Facebook",

        // === Чат-бот ===
        "chatbot-title": "ИИ Ассистент",
        "chatbot-status-online": "В сети",
        "chatbot-placeholder": "Введите ваше сообщение...",
        "chatbot-welcome": "👋 Привет! Я ваш ИИ-ассистент. Чем могу помочь сегодня?",
        "chatbot-quick-usage": "📱 Использование",
        "chatbot-quick-predictions": "🎯 Прогнозы",
        "chatbot-quick-promo": "🎁 Промокод",

        // === Игра ===
        "game-instruction": "Нажмите на первый коэффициент, чтобы начать раскрывать свою судьбу, поднимаясь вверх.",
        "game-over-instruction": "Перезапустить игру",
        "system-status": "Система активна",
        "precision": "Точность",
        "games-played": "Сыграно игр",

        // === Заблокированный аккаунт ===
        "blocked-account-title": "Неактивный аккаунт",
        "blocked-account-message": "Система обнаружила, что использованный вами ID не был создан с промокодом: HACKZZ1. Для активации приложения вы должны создать новый аккаунт {{bookmaker}} с использованием промокода: HACKZZ1.",

        // === Модальное окно предупреждения ===
        "warning-modal-title": "⚠️ Важное напоминание",
        "warning-promo-title": "Требуется промокод HACKZZ1",
        "warning-promo-text": "Прогнозы будут <strong>НЕВЕРНЫМИ</strong>, если вы не использовали промокод <span class=\"highlight-code\">HACKZZ1</span> при регистрации в <strong>{{bookmaker}}</strong>.",
        "warning-strategy-title": "Оптимальная стратегия прибыли",
        "warning-strategy-intro": "Чтобы максимизировать прибыль и минимизировать риски:",
        "warning-strategy-limit": "Ограничьте выигрыш коэффициентом <span class=\"highlight-cote\">x6.71</span>",
        "warning-strategy-withdraw": "Регулярно выводите выигрыши",
        "warning-strategy-never": "Никогда не превышайте <span class=\"highlight-cote\">x6.71</span>, чтобы оставаться в безопасной зоне",
        "warning-footer-note": "💡 Это напоминание появится в ваших первых 4 играх",
        "warning-modal-button": "Понятно",

        // === Установка PWA ===
        "install-app-title": "Установить приложение",
        "install-app-description": "Добавьте это приложение на главный экран для быстрого доступа",
        "install-btn": "Установить",
        "dismiss-btn": "Позже",

        // === Навигация ===
        "back-to-home": "Вернуться на главную",
        "logout": "Выйти",

        // === Сообщения об ошибках ===
        "success-login": "Вход выполнен успешно!",
        "success-registration": "Регистрация успешна! Перенаправление...",
        "error-login": "Ошибка входа. Пожалуйста, проверьте ваш ID и пароль.",
        "error-registration": "Ошибка регистрации. ID может уже существовать или пароли не совпадают.",
        "error-identifiant-empty": "ID пуст",
        "error-identifiant-format": "ID должен содержать от 10 до 12 цифр.",
        "error-password-empty": "Пароль пуст.",
        "error-password-length": "Пароль должен содержать от 6 до 12 символов.",
        "error-password-match": "Пароли не совпадают.",
        "error-privacy-not-accepted": "Пожалуйста, примите политику конфиденциальности.",
        "error-identifiant-taken": "Этот ID уже существует для {{bookmaker}}.",
        "error-generic": "Произошла ошибка. Пожалуйста, попробуйте снова.",

        // === Разное ===
        "form-title": "HACKZZ1 - Прогнозы Крэш",
        "option-1xbet": "1xBet",
        "option-melbet": "Melbet",
        "option-888starz": "888Starz",
        "option-megapari": "MegaPari",
        "option-betwinner": "BetWinner"
    },

    // ========================================
    // TURC
    // ========================================
    "tr": {
        // === Kimlik Doğrulama ===
        "show-login": "Giriş Yap",
        "show-signup": "Kayıt Ol",
        "promo-code-title": "Promosyon kodu: HACKZZ1",
        "promo-code-text": "Uygulamanın düzgün çalışması için tam kayıt veya telefon kaydı sırasında promosyon kodunu kullanmalısınız: HACKZZ1. Bu kod, hesabınızın uygulamanın özellikleriyle uyumlu olmasını sağlar. (Not: Şifre asla {{bookmaker}} şifrenizle aynı olmamalıdır) ⚠️ 1 tıkla oluşturulan hesaplarla uyumlu değildir.",
        "login-id-label": "{{bookmaker}} ID",
        "login-id-placeholder": "ID'nizi girin",
        "password-label": "Şifre",
        "password-placeholder": "Şifrenizi girin",
        "login-btn": "Giriş Yap",
        "signup-link-text": "{{bookmaker}} üzerinde hesap oluştur",
        "signup-id-label": "{{bookmaker}} ID",
        "signup-id-placeholder": "Bir {{bookmaker}} ID girin",
        "confirm-password-label": "Şifreyi Onayla",
        "confirm-password-placeholder": "Şifrenizi onaylayın",
        "privacy-checkbox-label": "Okudum ",
        "privacy-link-text": "gizlilik politikası",
        "signup-btn": "Kayıt Ol",
        "privacy-modal-title": "Gizlilik Politikası",
        "privacy-modal-text": "Uygulamamızı kullandığınızda, kişisel bilgilerinizi toplamıyoruz. {{bookmaker}} hesabınıza bağlantı doğrudan platformlarında yapılır.",
        "modal-close-btn": "Kapat",

        // === Bahis Şirketi Seçim Sayfası ===
        "choice-title": "Bahis şirketinizi seçin",
        "choice-text": "Devam etmek için tercih ettiğiniz platformu seçin.",
        "badge-recommended": "Önerilen",
        "badge-popular": "Popüler",
        "feature-reliability": "%100 Güvenilir",
        "feature-activation": "Hızlı Aktivasyon",
        "feature-support": "7/24 Destek",
        "cta-choose-1xbet": "1xBet Seç",
        "cta-choose-melbet": "Melbet Seç",
        "info-card-important": "Önemli",
        "info-card-advice": "İpucu",
        "info-card-security": "Güvenlik",
        "info-card-promo-required": "Gerekli promosyon kodu: <strong class=\"promo-highlight\">HACKZZ1</strong>",
        "info-card-promo-warning": "Bu kod olmadan uygulama çalışmayacak",
        "footer-security-text": "Verileriniz güvende ve gizli",
        "hack-guarantee-message": "Her iki platform da sistemimizle %100 güvenilirdir.",
        "deposit-message": "<strong>💰 {{bookmaker}} hesabınıza yatırım zorunludur</strong> uygulamanın hesabınızı tanıması ve en iyi tahminleri etkinleştirmesi için. Hack'i etkinleştirmek için <strong>HACKZZ1</strong> promosyon koduyla kaydolun.",
        "deposit-notice": "💰 {{bookmaker}} hesabınıza yatırım zorunludur uygulamanın hesabınızı tanıması ve en iyi tahminleri etkinleştirmesi için.",
        "welcome-deposit-notice": "<strong>💰 {{bookmaker}} hesabınıza yatırım zorunludur</strong> uygulamanın hesabınızı tanıması ve en iyi tahminleri etkinleştirmesi için.",
        "warning-deposit-title": "Yatırım Gerekli",
        "warning-deposit-text": "<strong>{{bookmaker}} hesabınıza yatırım zorunludur</strong> uygulamanın hesabınızı tanıması ve en iyi tahminleri etkinleştirmesi için.",

        // === Index / Hoş Geldiniz Sayfası ===
        "welcome-title": "Hoş Geldiniz",
        "welcome-text-1": "⚠️ ÖNEMLİ – PROMOSYON KODUYLA KAYIT ZORUNLUDUR: HACKZZ1",
        "welcome-description": "Uygulamayı kullanmak ve doğru tahminler almak için <strong>{{bookmaker}}</strong> hesabınızı promosyon koduyla oluşturmalısınız: <span class=\"promo-code-highlight\">HACKZZ1</span>. Bu kod olmadan uygulama etkinleşmeyecek ve hesabınıza bağlanamayacak, bu nedenle hiçbir tahmin kullanılamayacak.",
        "welcome-text-note": "📌 Hatırlatma: Uygulama yalnızca HACKZZ1 promosyon koduyla oluşturulan hesaplarla çalışacak şekilde tasarlanmıştır. Diğer kayıt yöntemleri erişimi imkansız kılacaktır.",
        "security-password-note": "Not: Şifre asla {{bookmaker}} şifrenizle aynı olmamalıdır",
        "start-game-button": "Oynamaya Başla",

        // === Video Eğitimi ===
        "video-tutorial-button": "📺 Video Eğitimini İzle",
        "video-modal-title": "Kullanım Eğitimi",
        "video-loading": "Video yükleniyor...",
        "video-tutorial-description": "Facebook'ta tam eğitimimizi izleyin",
        "video-fallback-text": "Video doğrudan yüklenemiyor.",
        "video-watch-on-facebook": "Facebook'ta İzle",

        // === Chatbot ===
        "chatbot-title": "AI Asistan",
        "chatbot-status-online": "Çevrimiçi",
        "chatbot-placeholder": "Mesajınızı yazın...",
        "chatbot-welcome": "👋 Merhaba! Ben AI asistanınızım. Bugün size nasıl yardımcı olabilirim?",
        "chatbot-quick-usage": "📱 Kullanım",
        "chatbot-quick-predictions": "🎯 Tahminler",
        "chatbot-quick-promo": "🎁 Promo kodu",

        // === Oyun ===
        "game-instruction": "Kaderinizi ortaya çıkarmaya başlamak için ilk orana tıklayın.",
        "game-over-instruction": "Oyunu yeniden başlat",
        "system-status": "Sistem aktif",
        "precision": "Hassasiyet",
        "games-played": "Oynanan oyunlar",

        // === Engelli Hesap ===
        "blocked-account-title": "Aktif olmayan hesap",
        "blocked-account-message": "Sistem, kullandığınız ID'nin promosyon koduyla oluşturulmadığını tespit etti: HACKZZ1. Uygulamayı etkinleştirmek için promosyon kodunu kullanarak yeni bir {{bookmaker}} hesabı oluşturmalısınız: HACKZZ1.",

        // === Uyarı Modalı ===
        "warning-modal-title": "⚠️ Önemli Hatırlatma",
        "warning-promo-title": "HACKZZ1 Promosyon Kodu Gerekli",
        "warning-promo-text": "<strong>{{bookmaker}}</strong> kaydolurken <span class=\"highlight-code\">HACKZZ1</span> promosyon kodunu kullanmadıysanız tahminler <strong>YANLIŞ</strong> olacaktır.",
        "warning-strategy-title": "Optimal Kar Stratejisi",
        "warning-strategy-intro": "Karınızı en üst düzeye çıkarmak ve riskleri en aza indirmek için:",
        "warning-strategy-limit": "Kazancınızı <span class=\"highlight-cote\">x6.71</span> oranla sınırlayın",
        "warning-strategy-withdraw": "Kazancınızı düzenli olarak çekin",
        "warning-strategy-never": "Güvenli bölgede kalmak için asla <span class=\"highlight-cote\">x6.71</span>'i geçmeyin",
        "warning-footer-note": "💡 Bu hatırlatma ilk 4 oyununuzda görünecektir",
        "warning-modal-button": "Anladım",

        // === PWA Kurulumu ===
        "install-app-title": "Uygulamayı Yükle",
        "install-app-description": "Hızlı erişim için bu uygulamayı ana ekranınıza ekleyin",
        "install-btn": "Yükle",
        "dismiss-btn": "Daha sonra",

        // === Navigasyon ===
        "back-to-home": "Ana sayfaya dön",
        "logout": "Çıkış",

        // === Hata Mesajları ===
        "success-login": "Giriş başarılı!",
        "success-registration": "Kayıt başarılı! Yönlendiriliyor...",
        "error-login": "Giriş başarısız. Lütfen ID ve şifrenizi kontrol edin.",
        "error-registration": "Kayıt başarısız. ID zaten mevcut olabilir veya şifreler eşleşmiyor.",
        "error-identifiant-empty": "ID boş",
        "error-identifiant-format": "ID 10 ile 12 rakam arasında olmalıdır.",
        "error-password-empty": "Şifre boş.",
        "error-password-length": "Şifre 6 ile 12 karakter arasında olmalıdır.",
        "error-password-match": "Şifreler eşleşmiyor.",
        "error-privacy-not-accepted": "Lütfen gizlilik politikasını kabul edin.",
        "error-identifiant-taken": "Bu ID {{bookmaker}} için zaten mevcut.",
        "error-generic": "Bir hata oluştu. Lütfen tekrar deneyin.",

        // === Çeşitli ===
        "form-title": "HACKZZ1 - Crash Tahminleri",
        "option-1xbet": "1xBet",
        "option-melbet": "Melbet",
        "option-888starz": "888Starz",
        "option-megapari": "MegaPari",
        "option-betwinner": "BetWinner"
    }
};

// ========================================
// FONCTIONS D'APPLICATION DES TRADUCTIONS
// ========================================

window.translations = translations;
if (!window.PLAYER_TRANSLATIONS_DICTIONARY_ONLY) document.addEventListener('DOMContentLoaded', () => {
    /**
     * Applique les traductions à tous les éléments avec data-key
     */
    function applyTranslations() {
        // Le serveur est l'autorité; ni l'URL ni un ancien stockage ne choisissent la langue.
        const urlParams = new URLSearchParams(window.location.search);
        const requestedLanguage = window.PLAYER_LANGUAGE ? .language || document.documentElement.lang || 'en';
        const lang = translations[requestedLanguage] ? requestedLanguage : 'en';

        // Récupérer le bookmaker depuis l'URL, sessionStorage ou défaut à '1xbet'
        let storedBookmaker = '';
        try {
            storedBookmaker = sessionStorage.getItem('bookmaker') || '';
        } catch (_) {}
        const bookmakerParam = urlParams.get('bookmaker') || storedBookmaker || '1xbet';
        const bkNamesMap = {
            '1xbet': '1xBet',
            'melbet': 'Melbet',
            '888starz': '888Starz',
            'megapari': 'MegaPari',
            'betwinner': 'BetWinner'
        };
        const bookmakerName = bkNamesMap[bookmakerParam] || '1xBet';

        // La persistance du bookmaker reste indépendante de la langue.
        try {
            sessionStorage.setItem('bookmaker', bookmakerParam);
        } catch (_) {}

        // Appliquer le thème du bookmaker
        document.body.classList.remove('theme-1xbet', 'theme-melbet', 'theme-888starz', 'theme-megapari', 'theme-betwinner');
        document.body.classList.add(`theme-${bookmakerParam}`);
        // Appliquer les variables CSS du thème
        applyBookmakerCSSVars(bookmakerParam);

        // Utiliser exclusivement les dictionnaires locaux; secours anglais.
        const currentTranslations = translations[lang] || translations['en'];

        // Appliquer les traductions à tous les éléments avec data-key
        document.querySelectorAll('[data-key]').forEach(element => {
            const key = element.getAttribute('data-key');
            if (currentTranslations[key]) {
                let translatedText = currentTranslations[key];

                // Remplacer {{bookmaker}} par le nom réel du bookmaker
                translatedText = translatedText.replace(/\{\{bookmaker\}\}/g, bookmakerName);

                // Appliquer selon le type d'élément
                if ((element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') && element.hasAttribute('placeholder')) {
                    if (element.placeholder !== translatedText) element.placeholder = translatedText;
                } else if (element.tagName === 'INPUT' && ['button', 'submit', 'reset'].includes(element.type)) {
                    if (element.value !== translatedText) element.value = translatedText;
                } else if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    // Ne jamais remplacer une saisie de compte ou de mot de passe.
                } else {
                    if (element.innerHTML !== translatedText) element.innerHTML = translatedText;
                }
            }
        });

        // Définir la langue du document HTML
        document.documentElement.lang = lang;

        // Ajouter la direction RTL pour l'arabe
        if (lang === 'ar') {
            document.documentElement.dir = 'rtl';
            document.body.classList.add('rtl');
        } else {
            document.documentElement.dir = 'ltr';
            document.body.classList.remove('rtl');
        }

        // Mettre à jour le sélecteur de langue si présent
        const languageSelect = document.getElementById('language-select');
        if (languageSelect) {
            languageSelect.value = window.PLAYER_LANGUAGE ? .source === 'manual' ? lang : 'auto';
            languageSelect.title = lang;
        }
    }

    /**
     * Obtient une traduction spécifique par clé
     * @param {string} key - La clé de traduction
     * @param {string} [lang] - La langue (optionnel, utilise la langue actuelle si non spécifié)
     * @returns {string} - Le texte traduit ou la clé si non trouvé
     */
    function getTranslation(key, lang = null) {
        if (!lang) {
            lang = window.PLAYER_LANGUAGE ? .language || document.documentElement.lang || 'en';
        }
        const currentTranslations = translations[lang] || translations['en'];
        return currentTranslations[key] || key;
    }

    /**
     * Change la langue de l'application
     * @param {string} newLang - Le code de la nouvelle langue
     */
    function changeLanguage(newLang) {
        if (window.playerSetManualLanguage) window.playerSetManualLanguage(newLang);
    }

    // Rendu initial et réapplication après une nouvelle décision serveur.
    applyTranslations();
    window.addEventListener('playerlanguagechange', applyTranslations);
    let translationPending = false;
    new MutationObserver(records => {
        const hasNewKeys = records.some(record =>
            Array.from(record.addedNodes).some(node => node.nodeType === 1 &&
                (node.matches('[data-key]') || node.querySelector('[data-key]'))));
        if (!hasNewKeys || translationPending) return;
        translationPending = true;
        queueMicrotask(() => {
            translationPending = false;
            applyTranslations();
        });
    }).observe(document.body, {
        childList: true,
        subtree: true
    });

    // Exposer les fonctions globalement pour utilisation externe
    function applyBookmakerCSSVars(bookmaker) {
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
    window.applyBookmakerCSSVars = applyBookmakerCSSVars;

    window.applyTranslations = applyTranslations;
    window.getTranslation = getTranslation;
    window.changeLanguage = changeLanguage;
    window.translations = translations;
});