// Функция за навигация към страници
function goTo(page) {
    window.location.href = page;
}

// Функция за смяна на тема (за div)
const toggleThemeDiv = document.getElementById('toggleThemeDiv');
toggleThemeDiv.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});
