console.log('Meu PWA carregou!');

// Vamos adicionar interatividade simples
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM carregado completamente');
    
    // Exemplo: mostrar data atual
    const dataHoje = new Date().toLocaleDateString('pt-BR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const main = document.querySelector('main');
    main.innerHTML += `<p><strong>Hoje é:</strong> ${dataHoje}</p>`;
});