document.addEventListener('DOMContentLoaded', function () {

    // --- Menu responsivo (hambúrguer) ---
    const menuToggle = document.getElementById('menuToggle');
    const menuPrincipal = document.getElementById('menuPrincipal');

    if (menuToggle && menuPrincipal) {
        menuToggle.addEventListener('click', function () {
            const aberto = menuPrincipal.classList.toggle('ativo');
            menuToggle.setAttribute('aria-expanded', aberto ? 'true' : 'false');
        });
    }

    // --- Busca (certificados / projetos) ---
    const searchInput = document.getElementById('searchInput');

    if (!searchInput) {
        return;
    }

    // Cards pesquisáveis na página atual (certificados ou projetos).
    const cards = document.querySelectorAll('.certificado__link, .projeto__card');

    // Sem cards para filtrar nesta página: nada a fazer.
    if (cards.length === 0) {
        return;
    }

    searchInput.addEventListener('input', function () {

        const termoBusca = searchInput.value.trim().toLowerCase();

        cards.forEach(function (card) {
            // textContent cobre título, instituição, techs e descrição
            // sem depender de um elemento específico existir no card.
            const conteudo = card.textContent.toLowerCase();
            const corresponde = conteudo.includes(termoBusca);

            card.style.display = corresponde ? '' : 'none';
        });
    });
});
