document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('themeToggle');

    // 1. Функция за прилагане на темата (за по-чист код)
    const applyTheme = (isDark) => {
        if (isDark) {
            document.body.classList.add('dark-theme');
        } else {
            document.body.classList.remove('dark-theme');
        }
    };

    // 2. Проверка при първоначално зареждане
    const savedTheme = localStorage.getItem('darkTheme') === 'true';
    applyTheme(savedTheme);

    // 3. Логика за бутона "Смени тема"
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const isDark = document.body.classList.toggle('dark-theme');
            localStorage.setItem('darkTheme', isDark);
            
            // Малък бонус: Анимация на иконата или текста, ако желаеш
            console.log("Темата е сменена. Тъмен режим:", isDark);
        });
    }
});

/**
 * 4. Функция за филтриране и пренасочване.
 * Забележка: Увери се, че в HTML твоят <select> има id="searchCategory"
 */
function applyFilters() {
    const categorySelect = document.getElementById("searchCategory");
    
    // Проверка дали елементът съществува, за да не гърми грешка в конзолата
    if (!categorySelect) {
        console.error("Елементът 'searchCategory' не е намерен в HTML!");
        return;
    }

    const selectedValue = categorySelect.value;

    if (selectedValue && selectedValue !== "") {
        // Форматираме URL адреса
        // Вече пренасочваме към файл от типа: mens_category.html, womens_category.html и т.н.
        const targetUrl = `${selectedValue}_category.html`;
        window.location.href = targetUrl;
    } else {
        alert("Моля, изберете валидна категория от списъка!");
    }
}