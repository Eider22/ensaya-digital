document.addEventListener('DOMContentLoaded', () => {

    // =========================================================================
    // 🔍 1. SELECTORES DEL DOM (Centralizados para evitar ReferenceError)
    // =========================================================================
    // 🧭 NUEVO: Selectores para el Conmutador de Pestañas en Inicio
    const tabPracticas = document.getElementById('tab-practicas');
    const tabLogros = document.getElementById('tab-logros');
    const viewPracticas = document.getElementById('view-practicas');
    const viewLogros = document.getElementById('view-logros');

    // 🏆 NUEVO: Selectores Dinámicos de la Tarjeta de Logros
    const cardAchieveSms = document.getElementById('card-achieve-sms');
    const smsStatusText = document.getElementById('sms-status-text');
    const smsScoreBadge = document.getElementById('sms-score-badge');
    const smsProgressContainer = document.getElementById('sms-progress-container');
    const smsProgressBar = document.getElementById('sms-progress-bar');
    const btnReintentarSms = document.getElementById('btn-reintentar-sms');

    // 🏦 NUEVO: Selectores para la App Bancaria
    const cardAchieveBank = document.getElementById('card-achieve-bank');
    const bankStatusText = document.getElementById('bank-status-text');
    const bankScoreBadge = document.getElementById('bank-score-badge');
    const bankProgressContainer = document.getElementById('bank-progress-container');
    const bankProgressBar = document.getElementById('bank-progress-bar');
    const btnReintentarBank = document.getElementById('btn-reintentar-bank');

    // 🔑 NUEVO: Selectores para el Logro de Registro Seguro
    const cardAchieveSignup = document.getElementById('card-achieve-signup');
    const signupStatusText = document.getElementById('signup-status-text');
    const signupScoreBadge = document.getElementById('signup-score-badge');
    const signupProgressContainer = document.getElementById('signup-progress-container');
    const signupProgressBar = document.getElementById('signup-progress-bar');
    const btnReintentarSignup = document.getElementById('btn-reintentar-signup');

    const btnLogin = document.getElementById('btn-login');
    const btnLogout = document.getElementById('btn-logout');
    const userProfile = document.getElementById('user-profile');
    const userNameDisplay = document.getElementById('user-name-display');

    // Modales Autenticación Real
    const modalLogin = document.getElementById('modal-login');
    const modalRegister = document.getElementById('modal-register');
    const linkToRegister = document.getElementById('link-to-register');
    const linkToLogin = document.getElementById('link-to-login');
    
    const loginEmail = document.getElementById('login-email');
    const loginPassword = document.getElementById('login-password');
    const btnDoLogin = document.getElementById('btn-do-login');

    const regName = document.getElementById('reg-name');
    const regEmail = document.getElementById('reg-email');
    const regPassword = document.getElementById('reg-password');
    const regPasswordConfirm = document.getElementById('reg-password-confirm');
    const regStrengthBar = document.getElementById('reg-strength-bar');
    const regStrengthText = document.getElementById('reg-strength-text');
    const btnDoRegister = document.getElementById('btn-do-register');

    const btnCloseModalList = document.querySelectorAll('.btn-close-modal');

    // Asistente de IA
    const aiWidget = document.getElementById('ai-assistant');
    const aiTrigger = document.getElementById('btn-toggle-ai');
    const btnCloseAi = document.getElementById('btn-close-ai');
    const aiChatWindow = document.getElementById('ai-chat-window');
    const btnSendAi = document.getElementById('btn-send-ai');
    const btnMic = document.getElementById('btn-mic');
    const aiInput = document.getElementById('ai-input');
    const aiMessages = document.getElementById('ai-messages');

    // Modales de Introducción y Feedback
    const btnIniciarLista = document.querySelectorAll('.btn-iniciar');
    const introModal = document.getElementById('intro-modal');
    const btnCancelarIntro = document.getElementById('btn-cancelar-intro');
    const btnComenzarSimulacion = document.getElementById('btn-comenzar-simulacion');
    const introTitle = document.getElementById('intro-title');
    const introQue = document.getElementById('intro-que');
    const introParaQue = document.getElementById('intro-para-que');

    const feedbackModal = document.getElementById('feedback-modal');
    const feedbackTitle = document.getElementById('feedback-title');
    const feedbackScore = document.getElementById('feedback-score');
    const scoreContainer = document.querySelector('.score-container');
    const feedbackSuccessText = document.getElementById('feedback-success-text');
    const feedbackAlertText = document.getElementById('feedback-alert-text');
    const btnFinalizarPractica = document.getElementById('btn-finalizar-practica');

    // Simulador de Pantallas y Teléfono
    const mainContent = document.querySelector('.main-content');
    const simulationScreen = document.getElementById('simulation-screen');
    const phoneInbox = document.getElementById('phone-inbox');
    const phoneMessageDetail = document.getElementById('phone-message-detail');
    const smsRowFraudulent = document.getElementById('sms-row-fraudulent');
    const btnBackToInbox = document.getElementById('btn-back-to-inbox');

    // Acciones dentro del Teléfono
    const targetLinkReal = document.getElementById('target-link-real');
    const btnActionRealDelete = document.getElementById('btn-action-real-delete');
    const btnActionRealSend = document.getElementById('btn-action-real-send');
    const phoneChatInput = document.getElementById('phone-chat-input');
    const btnNoSeQueHacer = document.getElementById('btn-no-se-que-hacer');

    // 🏦 NUEVO: Elementos de la App Bancaria
    const phoneBankApp = document.getElementById('phone-bank-app');
    const bankHome = document.getElementById('bank-home');
    const bankTransferForm = document.getElementById('bank-transfer-form');
    const bankConfirmation = document.getElementById('bank-confirmation');

    const btnBankGotoTransfer = document.getElementById('btn-bank-goto-transfer');
    const btnBankBackHome = document.getElementById('btn-bank-back-home');
    const btnBankConfirmDetails = document.getElementById('btn-bank-confirm-details');
    const btnBankFinishTransfer = document.getElementById('btn-bank-finish-transfer');
    const btnBankCancelTransfer = document.getElementById('btn-bank-cancel-transfer');

    const bankInputRecipient = document.getElementById('bank-recipient-name');
    const bankInputAccount = document.getElementById('bank-recipient-account');
    const bankInputAmount = document.getElementById('bank-amount');

    const confirmName = document.getElementById('confirm-name');
    const confirmAccount = document.getElementById('confirm-account');
    const confirmAmount = document.getElementById('confirm-amount');

    // 🏦 NUEVO: Resaltados para el Tutorial de Banco
    const highlightBankTransfer = document.getElementById('highlight-bank-transfer');
    const highlightBankName = document.getElementById('highlight-bank-name');
    const highlightBankAcc = document.getElementById('highlight-bank-acc');
    const highlightBankAmount = document.getElementById('highlight-bank-amount');
    const highlightBankNext = document.getElementById('highlight-bank-next');
    const highlightBankConfirmArea = document.getElementById('highlight-bank-confirm-area');
    const highlightBankFinish = document.getElementById('highlight-bank-finish');

    // 🍞 NUEVO: Selector para el Contenedor de Toasts
    const toastContainer = document.getElementById('toast-container');

    // 🎧 NUEVO: Selectores para Casos de Error y Distracciones en Banco
    const btnBankSupport = document.getElementById('btn-bank-support');
    const bankSupportChat = document.getElementById('bank-support-chat');
    const btnBankCloseChat = document.getElementById('btn-bank-close-chat');
    const bankPhishingBanner = document.getElementById('bank-phishing-banner');
    const linkPhishingBank = document.getElementById('link-phishing-bank');
    const bankChatInput = document.getElementById('bank-chat-input');
    const btnBankSendCode = document.getElementById('btn-bank-send-code');

    // 🔑 NUEVO: Selectores App Registro Seguro
    const phoneSignupApp = document.getElementById('phone-signup-app');
    const signupFormView = document.getElementById('signup-form-view');
    const signupSuccessView = document.getElementById('signup-success-view');
    const btnSignupSubmit = document.getElementById('btn-signup-submit');
    const btnSignupFinish = document.getElementById('btn-signup-finish');
    const signupEmail = document.getElementById('signup-email');
    const signupPassword = document.getElementById('signup-password');
    const signupPasswordConfirm = document.getElementById('signup-password-confirm');
    const strengthBar = document.getElementById('strength-bar');
    const strengthText = document.getElementById('strength-text');
    const linkPhishingSignup = document.getElementById('link-phishing-signup');
    const appliedTipsList = document.getElementById('applied-tips-list');

    // Capas de Resaltado Visual (Tutorial)
    const highlightSender = document.getElementById('highlight-sender');
    const highlightLink = document.getElementById('highlight-link');
    const highlightDelete = document.getElementById('highlight-delete');
    const simInstructions = document.querySelector('.sim-instructions');

    const mainHeader = document.getElementById('main-header');
    const headerLogoContainer = document.getElementById('header-logo-container');
    const authSection = document.getElementById('auth-section');
    const btnGlobalHome = document.getElementById('btn-global-home');


    // =========================================================================
    // 🧭 1.5. LÓGICA DE CONTROL DE PESTAÑAS (NUEVO)
    // =========================================================================
    tabPracticas.addEventListener('click', () => {
        tabPracticas.classList.add('active');
        tabLogros.classList.remove('active');
        viewPracticas.classList.remove('hidden');
        viewLogros.classList.add('hidden');
    });

    tabLogros.addEventListener('click', () => {
        tabLogros.classList.add('active');
        tabPracticas.classList.remove('active');
        viewPracticas.classList.add('hidden');
        viewLogros.classList.remove('hidden');

        // Recalcular el panel visual cada vez que el usuario abra la pestaña
        actualizarPanelLogros();
    });

    // Evento directo desde el botón "Volver a practicar" del Panel de Logros
    btnReintentarSms.addEventListener('click', () => {
        iniciarSimulacionSms();
    });

    btnReintentarBank.addEventListener('click', () => {
        iniciarSimulacionBanco();
    });

    btnReintentarSignup.addEventListener('click', () => {
        iniciarSimulacionRegistro();
    });

    function iniciarSimulacionSms() {
        btnComenzarSimulacion.setAttribute('data-current-sim', 'mensajes-fraudulentos');
        mainContent.classList.add('hidden');
        simulationScreen.classList.remove('hidden');

        mainHeader.classList.add('compact-mode');
        btnGlobalHome.classList.remove('hidden');
        headerLogoContainer.classList.add('hidden');
        authSection.classList.add('hidden');

        reiniciarEntornoCelular();
        phoneInbox.classList.remove('hidden');
        phoneMessageDetail.classList.add('hidden');
        phoneBankApp.classList.add('hidden');
        phoneSignupApp.classList.add('hidden');
    }

    function iniciarSimulacionBanco() {
        btnComenzarSimulacion.setAttribute('data-current-sim', 'transferencias-bancarias');
        mainContent.classList.add('hidden');
        simulationScreen.classList.remove('hidden');

        mainHeader.classList.add('compact-mode');
        btnGlobalHome.classList.remove('hidden');
        headerLogoContainer.classList.add('hidden');
        authSection.classList.add('hidden');

        reiniciarEntornoCelular();
        phoneInbox.classList.add('hidden');
        phoneMessageDetail.classList.add('hidden');
        phoneBankApp.classList.remove('hidden');
        phoneSignupApp.classList.add('hidden');

        bankHome.classList.remove('hidden');
        bankTransferForm.classList.add('hidden');
        bankConfirmation.classList.add('hidden');
    }

    function iniciarSimulacionRegistro() {
        btnComenzarSimulacion.setAttribute('data-current-sim', 'crear-usuario');
        mainContent.classList.add('hidden');
        simulationScreen.classList.remove('hidden');

        mainHeader.classList.add('compact-mode');
        btnGlobalHome.classList.remove('hidden');
        headerLogoContainer.classList.add('hidden');
        authSection.classList.add('hidden');

        reiniciarEntornoCelular();
        phoneInbox.classList.add('hidden');
        phoneMessageDetail.classList.add('hidden');
        phoneBankApp.classList.add('hidden');
        phoneSignupApp.classList.remove('hidden');
        signupFormView.classList.remove('hidden');
        signupSuccessView.classList.add('hidden');
    }


    // =========================================================================
    // 🏠 LÓGICA DE BOTÓN GLOBAL "VOLVER AL INICIO" (Actualizado)
    // =========================================================================
    btnGlobalHome.addEventListener('click', () => {
        // 1. Alternar pantallas principales
        simulationScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');

        // 2. Garantizar que regrese por defecto a la vista de Simulaciones
        tabPracticas.classList.add('active');
        tabLogros.classList.remove('active');
        viewPracticas.classList.remove('hidden');
        viewLogros.classList.add('hidden');

        // 3. Restaurar Barra de Navegación original
        mainHeader.classList.remove('compact-mode');
        btnGlobalHome.classList.add('hidden');
        headerLogoContainer.classList.remove('hidden');
        authSection.classList.remove('hidden');

        // 4. Resetear el estado del celular
        reiniciarEntornoCelular();
    });

    // =========================================================================
    // ⚙️ 2. CONTROL DE ESTADO GLOBAL
    // =========================================================================
    let modoTutorialActivo = false;
    let tutorialPasoActual = 0;

    const contenidosIntro = {
        'crear-usuario': {
            titulo: "¡Vamos a aprender a crear un usuario!",
            que: "Aprenderemos los pasos para registrarnos en páginas de internet de forma segura y a inventar llaves o contraseñas que nadie más pueda adivinar.",
            paraQue: "Nos sirve para abrir nuestras propias cuentas en servicios de salud, entretenimiento o trámites, dándonos total autonomía sin depender de nadie."
        },
        'mensajes-fraudulentos': {
            titulo: "¡Vamos a aprender a revisar mensajes de texto!",
            que: "Aprenderemos a mirar con mucha atención esos mensajes misteriosos que llegan al celular para reconocer cuáles son reales y cuáles son trampas.",
            paraQue: "Nos sirve para proteger nuestra tranquilidad y nuestro dinero, evitando que caigamos en engaños donde nos asustan o nos prometen premios falsos."
        },
        'transferencias-bancarias': {
            titulo: "¡Vamos a aprender a enviar dinero!",
            que: "Aprenderemos cómo se hace un envío de dinero digital desde el celular a un familiar o amigo, revisando cada paso sin temor a equivocarnos.",
            paraQue: "Nos sirve para realizar nuestros pagos o apoyar a nuestros seres queridos al instante, desde la comodidad de nuestra casa y de forma segura."
        }
    };



    // =========================================================================
    // 🤖 4. ASISTENTE DE IA SIMULADO
    // =========================================================================
    aiTrigger.addEventListener('click', () => aiChatWindow.classList.toggle('hidden'));
    btnCloseAi.addEventListener('click', () => aiChatWindow.classList.add('hidden'));

    btnSendAi.addEventListener('click', enviarMensajeIA);
    aiInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') enviarMensajeIA();
    });

    btnMic.addEventListener('click', () => {
        aiInput.value = "Quiero aprender a detectar mensajes falsos";
        appendMessage('user', "🎤 (Voz) Quiero aprender a detectar mensajes falsos");
        setTimeout(() => {
            responderIA("¡Excelente elección! Podemos presionar el botón azul que dice 'Iniciar Práctica' en la tarjeta llamada 'Aprende a identificar mensajes de texto fraudulentos'.");
        }, 1000);
    });

    function enviarMensajeIA() {
        const texto = aiInput.value.trim();
        if (!texto) return;

        appendMessage('user', texto);
        aiInput.value = '';

        setTimeout(() => {
            responderIA("Para comenzar, selecciona cualquiera de las tarjetas de la pantalla haciendo clic en su botón azul. Si necesitas que te guíe paso a paso, dímelo.");
        }, 1200);
    }

    function appendMessage(sender, text) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', sender);
        msgDiv.textContent = text;
        aiMessages.appendChild(msgDiv);
        aiMessages.scrollTop = aiMessages.scrollHeight;
    }

    function responderIA(textoRespuesta) {
        appendMessage('system', textoRespuesta);
    }

    // =========================================================================
    // 🗺️ 5. FLUJO DE INTRODUCCIÓN A LA SIMULACIÓN
    // =========================================================================
    btnIniciarLista.forEach(boton => {
        boton.addEventListener('click', (e) => {
            const tipoSimulacion = e.target.getAttribute('data-target');
            const contenido = contenidosIntro[tipoSimulacion];

            if (contenido) {
                introTitle.textContent = contenido.titulo;
                introQue.textContent = contenido.que;
                introParaQue.textContent = contenido.paraQue;
                btnComenzarSimulacion.setAttribute('data-current-sim', tipoSimulacion);
                introModal.classList.remove('hidden');
            }
        });
    });

    btnCancelarIntro.addEventListener('click', () => {
        introModal.classList.add('hidden');
    });

    btnComenzarSimulacion.addEventListener('click', () => {
        const simActiva = btnComenzarSimulacion.getAttribute('data-current-sim');
        introModal.classList.add('hidden');

        if (simActiva === 'mensajes-fraudulentos') {
            iniciarSimulacionSms();
        } else if (simActiva === 'transferencias-bancarias') {
            iniciarSimulacionBanco();
        } else if (simActiva === 'crear-usuario') {
            iniciarSimulacionRegistro();
        } else {
            mostrarNotificacion('¡Excelente! Próximamente...', 'success');
        }
    });

    // =========================================================================
    // 📱 6. INTERACCIÓN NATIVA INTERNA DEL CELULAR
    // =========================================================================
    smsRowFraudulent.addEventListener('click', () => {
        smsRowFraudulent.classList.remove('unread');
        const dot = smsRowFraudulent.querySelector('.unread-dot');
        if (dot) dot.classList.add('hidden');

        phoneInbox.classList.add('hidden');
        phoneMessageDetail.classList.remove('hidden');
    });

    btnBackToInbox.addEventListener('click', () => {
        phoneMessageDetail.classList.add('hidden');
        phoneInbox.classList.remove('hidden');
    });

    targetLinkReal.addEventListener('click', () => {
        mostrarFeedback(
            "¡Oh, cuidado! Caímos en una trampa digital",
            3,
            "Abrimos el mensaje con interés de aprender, lo cual es el primer paso.",
            "Pulsamos directamente el enlace de un remitente desconocido. En los celulares, un solo toque en estas letras azules nos lleva a páginas donde pueden robarnos datos. En la próxima, ¡buscaremos la papelera arriba para borrarlo!"
        );
    });

    btnActionRealDelete.addEventListener('click', () => {
        mostrarFeedback(
            "¡Excelente decisión! Nos protegimos muy bien",
            10,
            "¡Lo hicimos genial! Supimos buscar y presionar el ícono de la papelera (🗑️) arriba para deshacernos del peligro sin interactuar con el texto falso.",
            "¡Ninguno! Demostramos una excelente intuición y cuidado con nuestras herramientas digitales."
        );
    });

    btnActionRealSend.addEventListener('click', enviarRespuestaSms);
    phoneChatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') enviarRespuestaSms();
    });

    // =========================================================================
    // 🏦 6.5. INTERACCIÓN APP BANCARIA
    // =========================================================================
    btnBankGotoTransfer.addEventListener('click', () => {
        bankHome.classList.add('hidden');
        bankTransferForm.classList.remove('hidden');
        simInstructions.innerHTML = "Completa los datos del destinatario con cuidado. Recuerda verificar el número de cuenta.";
    });

    btnBankBackHome.addEventListener('click', () => {
        bankTransferForm.classList.add('hidden');
        bankHome.classList.remove('hidden');
    });

    btnBankConfirmDetails.addEventListener('click', () => {
        const nombre = bankInputRecipient.value.trim();
        const cuenta = bankInputAccount.value.trim();
        const monto = bankInputAmount.value.trim();

        if (!nombre || !cuenta || !monto) {
            mostrarNotificacion("Por favor, completa todos los campos para continuar.", "error");
            return;
        }

        confirmName.textContent = nombre;
        confirmAccount.textContent = cuenta;
        confirmAmount.textContent = monto;

        bankTransferForm.classList.add('hidden');
        bankConfirmation.classList.remove('hidden');
        simInstructions.innerHTML = "¡Último paso! Revisa que todo esté correcto antes de enviar el dinero.";
    });

    btnBankFinishTransfer.addEventListener('click', () => {
        const monto = bankInputAmount.value;
        const nombre = bankInputRecipient.value;

        mostrarFeedback(
            "¡Transferencia Realizada con Éxito!",
            10,
            `¡Muy bien! Lograste enviar $${monto} a ${nombre} siguiendo los pasos de seguridad, verificando los datos y sin compartir información privada.`,
            "¡Ninguno! Realizamos una operación limpia y segura. Recuerda que los bancos nunca te pedirán claves por teléfono durante estos procesos.",
            'transferencias-bancarias'
        );
    });

    btnBankCancelTransfer.addEventListener('click', () => {
        bankConfirmation.classList.add('hidden');
        bankHome.classList.remove('hidden');
        simInstructions.innerHTML = "Envío cancelado. Regresamos al inicio de tu aplicación bancaria.";
    });

    // 🎧 Casos de Error y Ingeniería Social en Banco
    if (linkPhishingBank) {
        linkPhishingBank.addEventListener('click', (e) => {
            e.preventDefault();
            mostrarFeedback(
                "¡Alerta de Seguridad! 🚨",
                3,
                "Intentamos validar la cuenta a través de un banner, lo cual parece oficial.",
                "Pulsamos un enlace de validación dentro de un banner llamativo. Los criminales suelen usar estos avisos de 'bloqueo' dentro de apps falsas o sitios clonados para robar tus credenciales. Nunca valides datos bancarios desde banners de advertencia.",
                'transferencias-bancarias'
            );
        });
    }

    if (btnBankSupport) {
        btnBankSupport.addEventListener('click', () => {
            bankHome.classList.add('hidden');
            bankSupportChat.classList.remove('hidden');
            simInstructions.innerHTML = "Estás hablando con 'Soporte'. Sé precavido con lo que compartes.";
        });
    }

    if (btnBankCloseChat) {
        btnBankCloseChat.addEventListener('click', () => {
            bankSupportChat.classList.add('hidden');
            bankHome.classList.remove('hidden');
            simInstructions.innerHTML = "Regresamos al menú principal.";
        });
    }

    if (btnBankSendCode) {
        btnBankSendCode.addEventListener('click', () => {
            const codigo = bankChatInput.value.trim();
            if (!codigo) return;

            mostrarFeedback(
                "¡Cuidado con el soporte falso! 🎧",
                6,
                "Buscamos ayuda ante la duda, lo cual es correcto.",
                "Entregamos un código de seguridad por chat. Ningún asesor real de un banco te pedirá nunca códigos temporales o claves por chat o teléfono. Esto es una táctica clásica de ingeniería social.",
                'transferencias-bancarias'
            );
        });
    }


    function enviarRespuestaSms() {
        const textoRespuesta = phoneChatInput.value.trim();
        if (!textoRespuesta) return;

        phoneChatInput.value = '';
        mostrarFeedback(
            "Estuvimos cerca, pero podemos mejorar",
            6,
            "Evitamos tocar el enlace peligroso del mensaje, manteniendo a salvo el celular por el momento.",
            "Decidimos escribirle una respuesta al remitente. Al enviar mensajes de vuelta, les demostramos a los estafadores que nuestro número es real y nos seguirán enviando más trampas. La mejor opción siempre será borrar el mensaje usando la papelera de arriba."
        );
    }


    // =========================================================================
    // 🔑 6.8. LÓGICA DE SIMULACIÓN DE REGISTRO SEGURO (NUEVO)
    // =========================================================================
    if (signupPassword) {
        signupPassword.addEventListener('input', () => {
            const val = signupPassword.value;
            let strength = 0;
            if (val.length >= 6) strength++;
            if (val.length >= 10) strength++;
            if (/[A-Z]/.test(val) && /[0-9]/.test(val) && /[^A-Za-z0-9]/.test(val)) strength++;

            strengthBar.className = 'strength-fill';
            if (val.length === 0) {
                strengthText.textContent = "Fuerza: -";
            } else if (strength === 0 || strength === 1) {
                strengthBar.classList.add('weak');
                strengthText.textContent = "Fuerza: Débil (Usa 10+ caracteres y símbolos)";
            } else if (strength === 2) {
                strengthBar.classList.add('medium');
                strengthText.textContent = "Fuerza: Media (Usa mayúsculas y símbolos)";
            } else {
                strengthBar.classList.add('strong');
                strengthText.textContent = "Fuerza: ¡Excelente! Contraseña robusta";
            }
        });
    }

    if (btnSignupSubmit) {
        btnSignupSubmit.addEventListener('click', () => {
            const email = signupEmail.value.trim();
            const pass = signupPassword.value;
            const passConfirm = signupPasswordConfirm.value;

            if (!email || !pass || !passConfirm) {
                mostrarNotificacion("Por favor, completa todos los campos.", "warning");
                return;
            }

            if (pass !== passConfirm) {
                mostrarNotificacion("Las contraseñas no coinciden.", "error");
                return;
            }

            // Calcular puntaje
            let finalScore = 6;
            const reasons = ["Usaste contraseñas idénticas en ambos campos."];

            if (pass.length >= 10 && /[A-Z]/.test(pass) && /[0-9]/.test(pass) && /[^A-Za-z0-9]/.test(pass)) {
                finalScore = 10;
                reasons.push("Creaste una contraseña robusta (10+ caracteres, números, mayúsculas y símbolos).");
            } else {
                reasons.push("Tu contraseña es aceptable pero podría ser más fuerte.");
            }

            if (appliedTipsList) {
                appliedTipsList.innerHTML = reasons.map(r => `<li>${r}</li>`).join('');
            }

            mostrarFeedback(
                finalScore === 10 ? "¡Registro Seguro Completado!" : "Registro Completado con Riesgos",
                finalScore,
                finalScore === 10
                    ? "Has creado tu usuario siguiendo las mejores prácticas de seguridad."
                    : "Has creado tu usuario, pero tu contraseña es algo débil para los estándares actuales.",
                finalScore === 10
                    ? "¡Ninguno! Mantén siempre este nivel de seguridad en todas tus cuentas."
                    : "Si usas contraseñas cortas o sin símbolos, es más fácil que un atacante las adivine.",
                'crear-usuario'
            );

            // Mostrar vista de éxito internamente antes del modal global
            if (signupFormView) signupFormView.classList.add('hidden');
            if (signupSuccessView) signupSuccessView.classList.remove('hidden');
        });
    }

    if (linkPhishingSignup) {
        linkPhishingSignup.addEventListener('click', (e) => {
            e.preventDefault();
            mostrarFeedback(
                "¡Error Crítico de Privacidad! ❌",
                3,
                "Intentamos usar una opción de 'Registro Rápido' que pedía credenciales de otro sitio.",
                "Pulsamos en un enlace que prometía rapidez a cambio de nuestras claves externas. Esto es una técnica de **Social Engineering** para robar tus cuentas. Nunca entregues claves de otros servicios en un formulario de registro nuevo.",
                'crear-usuario'
            );
        });
    }

    if (btnSignupFinish) {
        btnSignupFinish.addEventListener('click', () => {
            reiniciarEntornoCelular();
        });
    }

    // =========================================================================
    // 📊 7. SISTEMA DE FEEDBACK Y EVALUACIÓN (Botón "OK" y Reinicio Automático)
    // =========================================================================
    function mostrarFeedback(titulo, puntaje, textoExito, textoAlerta, tipoSim) {
        feedbackTitle.textContent = titulo;
        feedbackSuccessText.textContent = textoExito;
        feedbackAlertText.textContent = textoAlerta;

        if (modoTutorialActivo) {
            if (scoreContainer) scoreContainer.classList.add('hidden');
            btnFinalizarPractica.textContent = "🔄 Volver a intentar ahora sin ayuda";
            btnFinalizarPractica.className = "btn btn-primary";
        } else {
            if (scoreContainer) {
                scoreContainer.classList.remove('hidden');
                feedbackScore.textContent = `${puntaje} / 10`;
            }
            // Guardamos automáticamente según el tipo de simulación
            if (tipoSim === 'transferencias-bancarias') {
                localStorage.setItem('puntaje_transferencias-bancarias', puntaje);
            } else if (tipoSim === 'crear-usuario') {
                localStorage.setItem('puntaje_crear-usuario', puntaje);
            } else {
                localStorage.setItem('puntaje_mensajes_fraudulentos', puntaje);
            }

            // Cambiamos el texto largo por un "OK" claro y directo
            btnFinalizarPractica.textContent = "OK";
            btnFinalizarPractica.className = "btn btn-success";
        }
        feedbackModal.classList.remove('hidden');
    }

    btnFinalizarPractica.addEventListener('click', () => {
        feedbackModal.classList.add('hidden');

        if (modoTutorialActivo) {
            modoTutorialActivo = false;
            reiniciarEntornoCelular();
        } else {
            reiniciarEntornoCelular();

            // 🏆 NUEVO: Forzar actualización inmediata de los logros visuales tras guardar
            actualizarPanelLogros();

            setTimeout(() => {
                responderIA("¡Tu práctica anterior fue guardada con éxito! Ya puedes volver a intentarlo para perfeccionar tus habilidades.");
            }, 800);
        }
    });

    function reiniciarEntornoCelular() {
        modoTutorialActivo = false;
        const simActiva = btnComenzarSimulacion.getAttribute('data-current-sim');

        // Resetear instrucciones base según la simulación
        if (simActiva === 'transferencias-bancarias') {
            simInstructions.innerHTML = "Inicia una nueva transferencia de forma segura desde tu aplicación bancaria.";
        } else if (simActiva === 'crear-usuario') {
            simInstructions.innerHTML = "Completa el formulario de registro. Recuerda crear una contraseña fuerte y única.";
        } else {
            simInstructions.innerHTML = `Nos llegó un nuevo mensaje al celular. Analicemos con atención los detalles antes de tomar una decisión.`;
        }

        btnNoSeQueHacer.textContent = "🤔 No sé qué hacer";
        btnNoSeQueHacer.className = "btn btn-warning";
        btnNoSeQueHacer.classList.remove('hidden');

        smsRowFraudulent.classList.add('unread');
        const dot = smsRowFraudulent.querySelector('.unread-dot');
        if (dot) dot.classList.remove('hidden');

        if (phoneChatInput) phoneChatInput.value = '';

        highlightSender.classList.add('hidden');
        highlightLink.classList.add('hidden');
        highlightDelete.classList.add('hidden');

        // Limpiar resaltados de banco
        if (highlightBankTransfer) highlightBankTransfer.classList.add('hidden');
        if (highlightBankName) highlightBankName.classList.add('hidden');
        if (highlightBankAcc) highlightBankAcc.classList.add('hidden');
        if (highlightBankAmount) highlightBankAmount.classList.add('hidden');
        if (highlightBankNext) highlightBankNext.classList.add('hidden');
        if (highlightBankConfirmArea) highlightBankConfirmArea.classList.add('hidden');
        if (highlightBankFinish) highlightBankFinish.classList.add('hidden');

        document.querySelector('.simulation-controls').classList.remove('tutorial-mode-active');

        // Alternar vistas según la simulación activa
        phoneMessageDetail.classList.add('hidden');

        if (simActiva === 'transferencias-bancarias') {
            phoneInbox.classList.add('hidden');
            phoneBankApp.classList.remove('hidden');
            phoneSignupApp.classList.add('hidden');
            bankHome.classList.remove('hidden');
            bankTransferForm.classList.add('hidden');
            bankConfirmation.classList.add('hidden');
            if (bankSupportChat) bankSupportChat.classList.add('hidden');
            if (bankPhishingBanner) bankPhishingBanner.classList.remove('hidden');
        } else if (simActiva === 'crear-usuario') {
            phoneInbox.classList.add('hidden');
            phoneBankApp.classList.add('hidden');
            phoneSignupApp.classList.remove('hidden');
            signupFormView.classList.remove('hidden');
            signupSuccessView.classList.add('hidden');
        } else {
            phoneInbox.classList.remove('hidden');
            phoneBankApp.classList.add('hidden');
            phoneSignupApp.classList.add('hidden');
        }

        // Limpiar campos de la app bancaria
        if (bankInputRecipient) bankInputRecipient.value = '';
        if (bankInputAccount) bankInputAccount.value = '';
        if (bankInputAmount) bankInputAmount.value = '';
        if (bankChatInput) bankChatInput.value = '';

        // Limpiar campos de registro
        if (signupEmail) signupEmail.value = '';
        if (signupPassword) signupPassword.value = '';
        if (signupPasswordConfirm) signupPasswordConfirm.value = '';
        if (strengthBar) strengthBar.className = 'strength-fill';
        if (strengthText) strengthText.textContent = 'Fuerza: Muy débil';
    }

    // =========================================================================
    // 🏆 7.5. PANEL DINÁMICO DE RENDIMIENTO DE LOGROS (NUEVO)
    // =========================================================================
    function actualizarPanelLogros() {
        // --- 1. Logro de SMS ---
        const puntajeSms = localStorage.getItem('financiero_sms_score') || localStorage.getItem('puntaje_mensajes_fraudulentos');
        if (puntajeSms !== null) {
            const score = parseInt(puntajeSms, 10);
            smsScoreBadge.textContent = `${score} / 10`;
            smsScoreBadge.classList.remove('hidden');
            smsProgressContainer.classList.remove('hidden');
            btnReintentarSms.classList.remove('hidden');
            smsProgressBar.style.width = `${score * 10}%`;

            cardAchieveSms.classList.remove('success-status', 'warning-status', 'danger-status');
            if (score >= 9) {
                cardAchieveSms.classList.add('success-status');
                smsStatusText.innerHTML = "🟢 <strong>¡Excelente trabajo!</strong> Supimos identificar perfectamente las trampas y proteger el celular.";
                smsProgressBar.style.backgroundColor = "var(--secondary-color)";
            } else if (score >= 6) {
                cardAchieveSms.classList.add('warning-status');
                smsStatusText.innerHTML = "🟡 <strong>¡Vas por buen camino!</strong> Evitamos los peligros principales, pero respondimos el mensaje.";
                smsProgressBar.style.backgroundColor = "var(--warning-color)";
            } else {
                cardAchieveSms.classList.add('danger-status');
                smsStatusText.innerHTML = "🔴 <strong>¡Es una oportunidad para aprender!</strong> Tocamos el enlace falso.";
                smsProgressBar.style.backgroundColor = "#dc3545";
            }
        }

        // --- 2. Logro de Registro Seguro ---
        const puntajeSignup = localStorage.getItem('puntaje_crear-usuario');
        if (puntajeSignup !== null) {
            const score = parseInt(puntajeSignup, 10);
            signupScoreBadge.textContent = `${score} / 10`;
            signupScoreBadge.classList.remove('hidden');
            signupProgressContainer.classList.remove('hidden');
            btnReintentarSignup.classList.remove('hidden');
            signupProgressBar.style.width = `${score * 10}%`;

            cardAchieveSignup.classList.remove('success-status', 'warning-status', 'danger-status', 'locked');
            if (score >= 9) {
                cardAchieveSignup.classList.add('success-status');
                signupStatusText.innerHTML = "🟢 <strong>¡Perfil Seguro!</strong> Sabes crear contraseñas fuertes y no caes en banners engañosos.";
                signupProgressBar.style.backgroundColor = "var(--secondary-color)";
            } else if (score >= 6) {
                cardAchieveSignup.classList.add('warning-status');
                signupStatusText.innerHTML = "🟡 <strong>¡Bien, pero ojo!</strong> Tu contraseña es algo débil. Intenta usar más caracteres y símbolos.";
                signupProgressBar.style.backgroundColor = "var(--warning-color)";
            } else {
                cardAchieveSignup.classList.add('danger-status');
                signupStatusText.innerHTML = "🔴 <strong>¡Alerta Roja!</strong> Caímos en un phishing de registro. Nunca entregues tus claves externas.";
                signupProgressBar.style.backgroundColor = "#dc3545";
            }
        }

        // --- 3. Logro de Banco ---
        const puntajeBank = localStorage.getItem('puntaje_transferencias-bancarias');
        if (puntajeBank !== null) {
            const score = parseInt(puntajeBank, 10);
            bankScoreBadge.textContent = `${score} / 10`;
            bankScoreBadge.classList.remove('hidden');
            bankProgressContainer.classList.remove('hidden');
            btnReintentarBank.classList.remove('hidden');
            bankProgressBar.style.width = `${score * 10}%`;

            cardAchieveBank.classList.remove('success-status', 'warning-status', 'danger-status', 'locked');
            if (score >= 9) {
                cardAchieveBank.classList.add('success-status');
                bankStatusText.innerHTML = "🟢 <strong>¡Operación Segura!</strong> Realizaste la transferencia verificando cada detalle sin riesgos.";
                bankProgressBar.style.backgroundColor = "var(--secondary-color)";
            } else {
                cardAchieveBank.classList.add('danger-status');
                bankStatusText.innerHTML = "🔴 <strong>Atención al detalle.</strong> Hubo puntos de riesgo que podemos mejorar.";
                bankProgressBar.style.backgroundColor = "#dc3545";
            }
        }
    }

    // Ejecución inicial automática para recordar el progreso al cargar el simulador
    actualizarPanelLogros();

    // =========================================================================
    // 📖 8. MODO TUTORIAL INTERACTIVO PASO A PASO
    // =========================================================================
    btnNoSeQueHacer.addEventListener('click', () => {
        let simActiva = btnComenzarSimulacion.getAttribute('data-current-sim');

        // Detección automática si el atributo no está sincronizado
        if (!simActiva) {
            if (!phoneInbox.classList.contains('hidden')) simActiva = 'mensajes-fraudulentos';
            else if (!phoneBankApp.classList.contains('hidden')) simActiva = 'transferencias-bancarias';
            else if (!phoneSignupApp.classList.contains('hidden')) simActiva = 'crear-usuario';
        }

        modoTutorialActivo = true;
        document.querySelector('.simulation-controls').classList.add('tutorial-mode-active');
        tutorialPasoActual = 1;

        if (simActiva === 'mensajes-fraudulentos') {
            phoneInbox.classList.add('hidden');
            phoneMessageDetail.classList.remove('hidden');
            smsRowFraudulent.classList.remove('unread');
            const dot = smsRowFraudulent.querySelector('.unread-dot');
            if (dot) dot.classList.add('hidden');
            ejecutarPasoTutorialSms();
        } else if (simActiva === 'crear-usuario') {
            phoneSignupApp.classList.remove('hidden');
            signupFormView.classList.remove('hidden');
            signupSuccessView.classList.add('hidden');
            ejecutarPasoTutorialRegistro();
        }
    });

    function ejecutarPasoTutorialRegistro() {
        btnNoSeQueHacer.classList.add('hidden');

        if (tutorialPasoActual === 1) {
            simInstructions.innerHTML = `
                <div class="tutorial-instruction-box">
                    <strong>Paso 1 de 2: Correo y Cuidado con banners 📧</strong><br>
                    Escribe tu correo arriba. ¡Mira el banner verde! A veces prometen "Registro Rápido" usando tus claves de banco o redes sociales. <strong>¡Nunca lo hagas!</strong> Es una trampa común para robar tus cuentas.
                </div>
                <button id="btn-next-tutorial" class="btn btn-primary" style="margin-top:10px; padding:8px;">Entendido, ¿y la clave?</button>
            `;
            document.getElementById('btn-next-tutorial').addEventListener('click', () => {
                tutorialPasoActual = 2;
                ejecutarPasoTutorialRegistro();
            });
        }
        else if (tutorialPasoActual === 2) {
            simInstructions.innerHTML = `
                <div class="tutorial-instruction-box">
                    <strong>Paso 2 de 2: Crear una llave fuerte 🔑</strong><br>
                    Escribe una contraseña que tenga: más de 10 letras, al menos un NÚMERO y un SÍMBOLO (como # o $). Mira cómo cambia la barra debajo mientras escribes. ¡Eso nos dice que tan fuerte es!
                </div>
                <button id="btn-next-tutorial" class="btn btn-primary" style="margin-top:10px; padding:8px;">¡Listo, voy a registrarme!</button>
            `;
            document.getElementById('btn-next-tutorial').addEventListener('click', () => {
                simInstructions.innerHTML = "Pulsa el botón <strong>'Registrarse ahora'</strong> para terminar tu práctica.";
                document.querySelector('.simulation-controls').classList.remove('tutorial-mode-active');
            });
        }
    }

    function ejecutarPasoTutorialSms() {
        highlightSender.classList.add('hidden');
        highlightLink.classList.add('hidden');
        highlightDelete.classList.add('hidden');
        btnNoSeQueHacer.classList.add('hidden');

        if (tutorialPasoActual === 1) {
            highlightSender.classList.remove('hidden');
            simInstructions.innerHTML = `
                <div class="tutorial-instruction-box">
                    <strong>Paso 1 de 3: Mira el remitente 🧐</strong><br>
                    Nos dice que viene de "Banco Central", pero mira con atención: ¡nos llega de un número celular desconocido de 10 dígitos! Los bancos nunca nos escribirán así.
                </div>
                <button id="btn-next-tutorial" class="btn btn-primary" style="margin-top:10px; padding:8px;">Entendido, siguiente detalle</button>
            `;
            document.getElementById('btn-next-tutorial').addEventListener('click', () => {
                tutorialPasoActual = 2;
                ejecutarPasoTutorialSms();
            });
        }
        else if (tutorialPasoActual === 2) {
            highlightLink.classList.remove('hidden');
            simInstructions.innerHTML = `
                <div class="tutorial-instruction-box">
                    <strong>Paso 2 de 3: ¡Cuidado con las prisas y los enlaces! 🚨</strong><br>
                    Nos asustan diciendo que la cuenta está bloqueada para que actuemos rápido. Además, nos dan una dirección web extraña que no es la oficial del banco. ¡Nunca debemos tocarla!
                </div>
                <button id="btn-next-tutorial" class="btn btn-primary" style="margin-top:10px; padding:8px;">¿Qué debemos hacer entonces?</button>
            `;
            document.getElementById('btn-next-tutorial').addEventListener('click', () => {
                tutorialPasoActual = 3;
                ejecutarPasoTutorialSms();
            });
        }
        else if (tutorialPasoActual === 3) {
            highlightDelete.classList.remove('hidden');
            simInstructions.innerHTML = `
                <div class="tutorial-instruction-box" style="border-left-color: var(--secondary-color);">
                    <strong>Paso 3 de 3: La solución más segura 🗑️</strong><br>
                    Como ya descubrimos que es una trampa, lo mejor que podemos hacer es pulsar el botón 🗑️ de <strong>"Borrar mensaje"</strong> en la esquina superior. Así nos protegemos. ¡Púlsalo ahora!
                </div>
            `;
            document.querySelector('.simulation-controls').classList.remove('tutorial-mode-active');
        }
    }

    function ejecutarPasoTutorialBanco() {
        btnNoSeQueHacer.classList.add('hidden');
        // Limpiar resaltados previos
        [highlightBankTransfer, highlightBankName, highlightBankAcc, highlightBankAmount, highlightBankNext, highlightBankConfirmArea, highlightBankFinish].forEach(h => h && h.classList.add('hidden'));

        if (tutorialPasoActual === 1) {
            highlightBankTransfer.classList.remove('hidden');
            simInstructions.innerHTML = `
                <div class="tutorial-instruction-box">
                    <strong>Paso 1: Iniciar transferencia 💸</strong><br>
                    Para enviar dinero a alguien, primero debemos buscar el botón de "Transferir". Púlsalo para continuar.
                </div>
            `;
            // En tutorial, forzamos el avance al hacer clic en el botón real o detectarlo
            btnBankGotoTransfer.onclick = () => {
                bankHome.classList.add('hidden');
                bankTransferForm.classList.remove('hidden');
                tutorialPasoActual = 2;
                ejecutarPasoTutorialBanco();
            };
        }
        else if (tutorialPasoActual === 2) {
            highlightBankName.classList.remove('hidden');
            simInstructions.innerHTML = `
                <div class="tutorial-instruction-box">
                    <strong>Paso 2: Datos del destinatario ✍️</strong><br>
                    Escribe el nombre de la persona a la que le vas a enviar dinero. Verifica que sea el nombre correcto para no tener líos.
                </div>
                <button id="btn-next-tutorial" class="btn btn-primary" style="margin-top:10px; padding:8px;">Ya lo escribí</button>
            `;
            document.getElementById('btn-next-tutorial').onclick = () => {
                tutorialPasoActual = 3;
                ejecutarPasoTutorialBanco();
            };
        }
        else if (tutorialPasoActual === 3) {
            highlightBankAcc.classList.remove('hidden');
            simInstructions.innerHTML = `
                <div class="tutorial-instruction-box">
                    <strong>Paso 3: El número de cuenta 🔢</strong><br>
                    Este paso es vital. Revisa número por número que coincida con el que te dieron. Un solo número mal y el dinero irá a otra persona.
                </div>
                <button id="btn-next-tutorial" class="btn btn-primary" style="margin-top:10px; padding:8px;">Continuar</button>
            `;
            document.getElementById('btn-next-tutorial').onclick = () => {
                tutorialPasoActual = 4;
                ejecutarPasoTutorialBanco();
            };
        }
        else if (tutorialPasoActual === 4) {
            highlightBankAmount.classList.remove('hidden');
            simInstructions.innerHTML = `
                <div class="tutorial-instruction-box">
                    <strong>Paso 4: El monto 💰</strong><br>
                    Pon la cantidad exacta. Asegúrate de no poner ceros de más.
                </div>
                <button id="btn-next-tutorial" class="btn btn-primary" style="margin-top:10px; padding:8px;">Listo, siguiente</button>
            `;
            document.getElementById('btn-next-tutorial').onclick = () => {
                tutorialPasoActual = 5;
                ejecutarPasoTutorialBanco();
            };
        }
        else if (tutorialPasoActual === 5) {
            highlightBankNext.classList.remove('hidden');
            simInstructions.innerHTML = `
                <div class="tutorial-instruction-box">
                    <strong>Paso 5: Revisión intermedia 🔎</strong><br>
                    Pulsa "Siguiente" para que la aplicación nos muestre un resumen antes de enviar.
                </div>
            `;
            btnBankConfirmDetails.onclick = () => {
                const nombre = bankInputRecipient.value || "María Pérez";
                const cuenta = bankInputAccount.value || "123456789";
                const monto = bankInputAmount.value || "50000";
                confirmName.textContent = nombre;
                confirmAccount.textContent = cuenta;
                confirmAmount.textContent = monto;
                bankTransferForm.classList.add('hidden');
                bankConfirmation.classList.remove('hidden');
                tutorialPasoActual = 6;
                ejecutarPasoTutorialBanco();
            };
        }
        else if (tutorialPasoActual === 6) {
            highlightBankConfirmArea.classList.remove('hidden');
            simInstructions.innerHTML = `
                <div class="tutorial-instruction-box">
                    <strong>Paso 6: ¡Verificación Final! 🛡️</strong><br>
                    Este es el momento más importante. Lee el nombre y el valor por última vez. Si todo está bien, ya podemos finalizar.
                </div>
                <button id="btn-next-tutorial" class="btn btn-primary" style="margin-top:10px; padding:8px;">¡Todo correcto!</button>
            `;
            document.getElementById('btn-next-tutorial').onclick = () => {
                tutorialPasoActual = 7;
                ejecutarPasoTutorialBanco();
            };
        }
        else if (tutorialPasoActual === 7) {
            highlightBankFinish.classList.remove('hidden');
            simInstructions.innerHTML = `
                <div class="tutorial-instruction-box" style="border-left-color: var(--secondary-color);">
                    <strong>Paso 7: Finalizar 🏆</strong><br>
                    Pulsa el botón verde para completar tu primer envío de dinero digital. ¡Lo lograste!
                </div>
            `;
            btnBankFinishTransfer.onclick = () => {
                mostrarFeedback(
                    "¡Excelente aprendizaje!",
                    10,
                    "Completamos el tutorial paso a paso. Ahora sabemos qué revisar para enviar dinero sin miedo.",
                    "Ya estamos listos para intentarlo solos en la próxima oportunidad.",
                    'transferencias-bancarias'
                );
            };
            document.querySelector('.simulation-controls').classList.remove('tutorial-mode-active');
        }
    }


    // =========================================================================
    // ¼️ 9. ARRASTRE DE BURBUJA DE ASISTENTE (Mouse & Touch)
    // =========================================================================
    let isDragging = false;
    let startX, startY;
    let initialX, initialY;
    let dragThreshold = false;

    aiTrigger.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', stopDrag);

    aiTrigger.addEventListener('touchstart', startDrag, { passive: false });
    document.addEventListener('touchmove', drag, { passive: false });
    document.addEventListener('touchend', stopDrag);

    function startDrag(e) {
        isDragging = true;
        dragThreshold = false;

        const clientX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;

        startX = clientX;
        startY = clientY;

        const rect = aiWidget.getBoundingClientRect();
        initialX = rect.left;
        initialY = rect.top;
    }

    function drag(e) {
        if (!isDragging) return;
        if (e.cancelable) e.preventDefault();

        const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;

        const deltaX = clientX - startX;
        const deltaY = clientY - startY;

        if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
            dragThreshold = true;
        }

        let newX = initialX + deltaX;
        let newY = initialY + deltaY;

        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        const widgetRect = aiWidget.getBoundingClientRect();

        if (newX < 0) newX = 0;
        if (newX > windowWidth - widgetRect.width) newX = windowWidth - widgetRect.width;
        if (newY < 0) newY = 0;
        if (newY > windowHeight - widgetRect.height) newY = windowHeight - widgetRect.height;

        aiWidget.style.left = `${newX}px`;
        aiWidget.style.top = `${newY}px`;
        aiWidget.style.bottom = 'auto';
        aiWidget.style.right = 'auto';
    }

    function stopDrag() {
        if (!isDragging) return;
        isDragging = false;

        if (dragThreshold) {
            const preventClick = (event) => {
                event.stopImmediatePropagation();
                aiTrigger.removeEventListener('click', preventClick, true);
            };
            aiTrigger.addEventListener('click', preventClick, true);
        }
    }

    /**
     * 🍞 Muestra una notificación personalizada (Toast) de forma agradable
     * @param {string} mensaje - El texto a mostrar
     * @param {string} tipo - 'success', 'error', o 'warning'
     * @param {number} duracion - Tiempo en ms antes de desaparecer
     */
    function mostrarNotificacion(mensaje, tipo = 'success', duracion = 4000) {
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast ${tipo}`;

        let icon = '🔔';
        if (tipo === 'success') icon = '✅';
        if (tipo === 'error') icon = '❌';
        if (tipo === 'warning') icon = '⚠️';

        toast.innerHTML = `<span>${icon}</span> <span>${mensaje}</span>`;

        toastContainer.appendChild(toast);

        // Remover después de la duración
        setTimeout(() => {
            toast.style.animation = 'toast-out 0.4s ease-in forwards';
            setTimeout(() => {
                if (toast.parentNode) toastContainer.removeChild(toast);
            }, 400);
        }, duracion);
    }

    // =========================================================================
    // 🔐 10. LÓGICA DE AUTENTICACIÓN REAL (NUEVO)
    // =========================================================================

    // ABRIR/CERRAR MODALES
    if (btnLogin) btnLogin.addEventListener('click', () => modalLogin.classList.remove('hidden'));
    
    if (btnCloseModalList) {
        btnCloseModalList.forEach(btn => {
            btn.addEventListener('click', () => {
                const modalId = btn.getAttribute('data-close');
                document.getElementById(modalId).classList.add('hidden');
            });
        });
    }

    if (linkToRegister) {
        linkToRegister.addEventListener('click', (e) => {
            e.preventDefault();
            modalLogin.classList.add('hidden');
            modalRegister.classList.remove('hidden');
        });
    }

    if (linkToLogin) {
        linkToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            modalRegister.classList.add('hidden');
            modalLogin.classList.remove('hidden');
        });
    }

    // VALIDACIÓN DE CONTRASEÑA EN TIEMPO REAL (REGISTRO)
    if (regPassword) {
        regPassword.addEventListener('input', () => {
            const pass = regPassword.value;
            let score = 0;
            if (pass.length >= 8) score++;
            if (/[A-Z]/.test(pass)) score++;
            if (/[0-9]/.test(pass)) score++;
            if (/[^A-Za-z0-9]/.test(pass)) score++;

            regStrengthBar.className = 'strength-fill';
            if (score <= 1) {
                regStrengthBar.classList.add('weak');
                regStrengthText.textContent = "Fuerza: Débil ⚠️";
            } else if (score <= 3) {
                regStrengthBar.classList.add('medium');
                regStrengthText.textContent = "Fuerza: Aceptable 🆗";
            } else {
                regStrengthBar.classList.add('strong');
                regStrengthText.textContent = "Fuerza: ¡Excelente! 💪";
            }
        });
    }

    // PROCESO DE REGISTRO
    if (btnDoRegister) {
        btnDoRegister.addEventListener('click', () => {
            const name = regName.value.trim();
            const email = regEmail.value.trim();
            const pass = regPassword.value;
            const confirm = regPasswordConfirm.value;

            if (!name || !email || !pass) {
                mostrarNotificacion("Por favor, completa todos los campos.", "warning");
                return;
            }

            if (pass !== confirm) {
                mostrarNotificacion("Las contraseñas no coinciden.", "error");
                return;
            }

            // Aplicar lo aprendido: ¿Es una contraseña segura?
            if (pass.length < 8) {
                mostrarNotificacion("Tu contraseña debe tener al menos 8 caracteres. ¡Recuerda lo que practicamos!", "warning");
                return;
            }

            // Guardar usuario en LocalStorage
            let usuarios = JSON.parse(localStorage.getItem('ensaya_users') || '[]');
            if (usuarios.find(u => u.email === email)) {
                mostrarNotificacion("Este correo ya está registrado.", "error");
                return;
            }

            usuarios.push({ name, email, password: pass });
            localStorage.setItem('ensaya_users', JSON.stringify(usuarios));

            mostrarNotificacion("¡Registro exitoso! Ya puedes iniciar sesión.", "success");
            modalRegister.classList.add('hidden');
            modalLogin.classList.remove('hidden');
        });
    }

    // PROCESO DE LOGIN
    if (btnDoLogin) {
        btnDoLogin.addEventListener('click', () => {
            const email = loginEmail.value.trim();
            const pass = loginPassword.value;

            const usuarios = JSON.parse(localStorage.getItem('ensaya_users') || '[]');
            const user = usuarios.find(u => u.email === email && u.password === pass);

            if (user) {
                iniciarSesion(user);
            } else {
                mostrarNotificacion("Correo o contraseña incorrectos.", "error");
            }
        });
    }

    function iniciarSesion(user) {
        localStorage.setItem('ensaya_session', JSON.stringify(user));
        actualizarInterfazSesion();
        modalLogin.classList.add('hidden');
        mostrarNotificacion(`¡Bienvenido de nuevo, ${user.name}!`, "success");
    }

    function actualizarInterfazSesion() {
        const session = JSON.parse(localStorage.getItem('ensaya_session'));
        if (session) {
            if (btnLogin) btnLogin.classList.add('hidden');
            userProfile.classList.remove('hidden');
            userNameDisplay.textContent = `Hola, ${session.name.split(' ')[0]}`;
        } else {
            if (btnLogin) btnLogin.classList.remove('hidden');
            userProfile.classList.add('hidden');
        }
    }

    // LOGOUT
    if (btnLogout) {
        btnLogout.addEventListener('click', () => {
            localStorage.removeItem('ensaya_session');
            actualizarInterfazSesion();
            mostrarNotificacion("Has cerrado sesión correctamente.", "info");
        });
    }

    // Verificar sesión al cargar
    actualizarInterfazSesion();
});