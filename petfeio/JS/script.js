document.addEventListener("DOMContentLoaded", () => {
    // Configurações fáceis de alterar
    const CONFIG = {
        instagramUser: "chae.jiin",
        instagramDmUrl: "https://ig.me/m/chae.jiin",
        artistAvatar: "🐱",
        clientAvatar: "🐶",
        typingDelayMs: 700,
    };

    const chatMessages = document.getElementById("chatMessages");
    const quickRepliesContainer = document.getElementById("quickReplies");
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");

    // Roteiro de respostas rápidas
    const QUICK_OPTIONS = [
        {
            id: "como-funciona",
            label: "Como funciona? 👀",
            userText: "Oi! Como funciona esse esquema de desenhar meu pet feio?",
            replies: [
                "É bem simples! Você me manda a foto mais caótica, engraçada ou fofa do seu pet lá na DM do Instagram 📸",
                "Eu faço o desenho feinho cheio de personalidade por apenas R$10 (via Pix) e te envio em alta qualidade pra usar de foto de perfil, figurinha ou imprimir! ✨",
            ],
        },
        {
            id: "processo",
            label: "Como você desenha? ✏️",
            userText: "Você que desenha mesmo ou é só IA?",
            replies: [
                "Sim, sou eu quem desenha! Toda a criação é autoral e feita manualmente por mim no Sketchbook, desde os traços e a construção da base até a coloração 🎨",
                "Só na etapa final que eu passo pela renderização no Gemini ou, quando necessário, para trabalhar texturas mais complexas. A IA não cria a ilustração do zero! A criação, o estilo artístico e a identidade de cada desenho são meus. ",
            ],
        },
        {
            id: "pedir-agora",
            label: "Quero pedir por R$10! 🐾",
            highlight: true,
            userText: "Amei! Quero pedir o desenho do meu pet por R$10!",
            replies: [
                "Ebaa!! Já separa a foto mais suspeita do seu bichinho e me chama na DM do Instagram agora mesmo 💌",
            ],
            cta: {
                label: `Chamar @${CONFIG.instagramUser} na DM →`,
                url: CONFIG.instagramDmUrl,
            },
        },
    ];

    // Cria o HTML de uma mensagem seguindo o padrão BEM
    function createMessageElement({ sender, text, cta = null, isTyping = false }) {
        const article = document.createElement("article");
        article.className = `message message--${sender}${isTyping ? " message--typing" : ""}`;

        const avatar = document.createElement("div");
        avatar.className = "message__avatar";
        avatar.setAttribute("aria-hidden", "true");
        avatar.textContent = sender === "artist" ? CONFIG.artistAvatar : CONFIG.clientAvatar;

        const bubble = document.createElement("div");
        bubble.className = "message__bubble";

        const paragraph = document.createElement("p");
        paragraph.className = "message__text";
        paragraph.textContent = text;
        bubble.appendChild(paragraph);

        if (cta) {
            const link = document.createElement("a");
            link.className = "message__cta";
            link.href = cta.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = cta.label;
            bubble.appendChild(link);
        }

        article.appendChild(avatar);
        article.appendChild(bubble);
        return article;
    }

    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function appendMessage(options) {
        const el = createMessageElement(options);
        chatMessages.appendChild(el);
        scrollToBottom();
        return el;
    }

    // Envia uma sequência de mensagens do artista com efeito de "digitando..."
    function sendArtistSequence(messages, cta = null) {
        let delay = 0;

        messages.forEach((text, index) => {
            const isLast = index === messages.length - 1;

            setTimeout(() => {
                const typingEl = appendMessage({
                    sender: "artist",
                    text: "digitando...",
                    isTyping: true,
                });

                setTimeout(() => {
                    typingEl.remove();
                    appendMessage({
                        sender: "artist",
                        text,
                        cta: isLast ? cta : null,
                    });
                }, CONFIG.typingDelayMs);
            }, delay);

            delay += CONFIG.typingDelayMs + 550;
        });
    }

    // Renderiza os botões de resposta rápida
    function renderQuickReplies() {
        quickRepliesContainer.innerHTML = "";

        QUICK_OPTIONS.forEach((option) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `quick-replies__btn${option.highlight ? " quick-replies__btn--highlight" : ""
                }`;
            btn.textContent = option.label;

            btn.addEventListener("click", () => {
                appendMessage({ sender: "client", text: option.userText });
                sendArtistSequence(option.replies, option.cta || null);
            });

            quickRepliesContainer.appendChild(btn);
        });
    }

    // Controle do pop-up de aviso (canto inferior esquerdo)
    const warningTrigger = document.getElementById("warningTrigger");
    const noticeModal = document.getElementById("noticeModal");
    const noticeModalClose = document.getElementById("noticeModalClose");
    const closeTriggers = noticeModal.querySelectorAll("[data-close-modal]");

    function openNoticeModal() {
        noticeModal.hidden = false;
        noticeModalClose.focus();
    }

    function closeNoticeModal() {
        noticeModal.hidden = true;
        warningTrigger.focus();
    }

    warningTrigger.addEventListener("click", openNoticeModal);
    noticeModalClose.addEventListener("click", closeNoticeModal);

    closeTriggers.forEach((el) => {
        el.addEventListener("click", closeNoticeModal);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !noticeModal.hidden) {
            closeNoticeModal();
        }
    });

    // Interação quando o visitante digita algo no input
    chatForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const userMessage = chatInput.value.trim();

        if (!userMessage) return;

        appendMessage({ sender: "client", text: userMessage });
        chatInput.value = "";

        sendArtistSequence(
            [
                "Amei a mensagem! Pra eu ver a fotinho do seu pet e fecharmos o desenho por R$10, clica aqui embaixo e me manda direto na DM do Instagram ✨",
            ],
            {
                label: `Abrir DM @${CONFIG.instagramUser} →`,
                url: CONFIG.instagramDmUrl,
            }
        );
    });

    // Inicialização da conversa
    renderQuickReplies();
    sendArtistSequence(
        [
            "Oii! Bem-vindo(a) ao meu cantinho ✧",
            "Eu desenho seu pet feio (e extremamente charmoso) por apenas R$10! 🐾💖",
            "Escolhe uma opção aqui embaixo ou já me chama na DM do Instagram pra mandar a foto dele!",
        ],
        {
            label: `Ir direto pra DM (@${CONFIG.instagramUser}) →`,
            url: CONFIG.instagramDmUrl,
        }
    );
});