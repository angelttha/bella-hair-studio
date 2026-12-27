//===================================
// BELLA HAIR STUDIO - JAVASCRIPT
//===================================

// 1. MENU MOBILE
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if(menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");

        const menuAberto = navMenu.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", menuAberto);
    });

    // Fecha o menu ao clicar em um link
    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// 3. LINK PARA AGENDAMENTO PELO WHATSAPP
const whatsappLink = document.getElementById("whatsapp-link");

if (whatsappLink) {
    const telefone = "5511999999999"; // Substitua pelo número real 
    const mensagem = "Olá! Gostaria de agendar um horário no Bella Hair Studio";

    whatsappLink.href = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;
    whatsappLink.target = "_blank";
    whatsappLink.rel = "noopener noreferrer"; 
}

// 4. ANIMAÇÃO SUAVE AO CLICAR NOS LINKS INTERNOS
document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const destino = link.getAttribute("href");

        if (destino && destino.length > 1) {
            const secao = document.querySelector(destino);

            if(secao) {
                event.preventDefault();
                secao.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
            });
            }
        }

    });
});