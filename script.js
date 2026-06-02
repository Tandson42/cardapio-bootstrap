const themeOptions = document.querySelectorAll('.theme-option');
const fontOptions = document.querySelectorAll('.font-option');
const body = document.body;

// 1. Verifica e aplica o TEMA salvo ao carregar a página
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme !== 'light') {
    body.classList.add(savedTheme + '-theme');
}

// 2. Verifica e aplica a FONTE salva ao carregar a página
const savedFont = localStorage.getItem('font') || 'Poppins';
body.style.fontFamily = `"${savedFont}", sans-serif`;

// 3. Lógica para trocar de TEMA
themeOptions.forEach(option => {
    option.addEventListener('click', (e) => {
        e.preventDefault();
        // Remove todas as classes de temas para resetar o body
        body.classList.remove('dark-theme', 'sepia-theme', 'ocean-theme');
        
        const selectedTheme = option.getAttribute('data-theme');
        if (selectedTheme !== 'light') {
            body.classList.add(selectedTheme + '-theme');
        }
        localStorage.setItem('theme', selectedTheme); // Salva no navegador
    });
});

// 4. Lógica para trocar de FONTE
fontOptions.forEach(option => {
    option.addEventListener('click', (e) => {
        e.preventDefault();
        const selectedFont = option.getAttribute('data-font');
        body.style.fontFamily = `"${selectedFont}", sans-serif`; // Altera via CSS inline
        localStorage.setItem('font', selectedFont); // Salva no navegador
    });
});
