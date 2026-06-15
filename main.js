// Simple interactions for the landing hub page
document.addEventListener('DOMContentLoaded', () => {
    // Dynamically update the footer text
    const year = new Date().getFullYear();
    const footerText = document.querySelector('.footer p');
    if (footerText) {
        footerText.innerHTML = `&copy; ${year} Abel Felipe &bull; Configuração de Pipelines Web &bull; Hospedado no Vercel`;
    }

    // Add interactive hover log for fun console representation
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', (e) => {
            const cardTitle = e.currentTarget.querySelector('h3').textContent;
            console.log(`%c[Interação] Mouse focou no card: ${cardTitle}`, 'color: #a855f7; font-weight: bold;');
        });
    });

    console.log('%c🚀 Hub de Projetos Carregado!', 'color: #22c55e; font-weight: bold; font-size: 14px;');
    console.log('%cPronto para exportar para o GitHub e implantar na Vercel.', 'color: #3b82f6;');
});
