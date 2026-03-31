// 1. Свързваме елементите от HTML
const themeToggle = document.getElementById('themeToggle');
const formContainer = document.querySelector('.form-container');
const form = document.getElementById('productForm');

const nameInput = document.getElementById('productName');
const quantityInput = document.getElementById('quantity');
const priceInput = document.getElementById('price');
const descriptionInput = document.getElementById('description');
const categorySelect = document.getElementById('category');
const imageInput = document.getElementById('image');

const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');

// Пътят към твоя JSON Server
const apiUrl = 'http://localhost:3000/products';

/* ==========================================
   ЛОГИКА ЗА ТЕМАТА (Поправена)
   ========================================== */
function applyTheme(isDark) {
    if (isDark) {
        document.body.classList.add('dark-theme');
        formContainer.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
        formContainer.classList.remove('dark-theme');
    }
}

// Проверка при зареждане на страницата
const savedTheme = localStorage.getItem('darkTheme') === 'true';
applyTheme(savedTheme);

// Слушател за бутона
themeToggle.addEventListener('click', () => {
    const isNowDark = !document.body.classList.contains('dark-theme');
    applyTheme(isNowDark);
    localStorage.setItem('darkTheme', isNowDark);
});

/* ==========================================
   ВАЛИДАЦИЯ И ИЗПРАЩАНЕ НА ДАННИ
   ========================================== */

function validateInputs(name, quantity, price, category) {
    if (!name) return "Моля, въведете име на продукта.";
    if (!quantity || quantity <= 0) return "Въведете валидно количество.";
    if (!price || price <= 0) return "Въведете валидна цена.";
    if (!category) return "Изберете категория.";
    return null;
}

form.addEventListener('submit', function(event) {
    event.preventDefault();

    // Взимане на стойностите
    const name = nameInput.value.trim();
    const quantity = Number(quantityInput.value);
    const price = Number(parseFloat(priceInput.value).toFixed(2));
    const description = descriptionInput.value.trim();
    const category = categorySelect.value;
    const image = imageInput.value.trim() || "https://via.placeholder.com/150";

    // Изчистване на стари съобщения
    errorMessage.textContent = "";
    successMessage.textContent = "";

    // Валидация
    const error = validateInputs(name, quantity, price, category);
    if (error) {
        errorMessage.textContent = error;
        return;
    }

    // Подготовка на обекта (Payload)
    const payload = {
        title: name,
        quantity: quantity,
        price: price,
        description: description,
        category: {
            name: category
        },
        image: image,
        created_at: new Date().toISOString()
    };

    // Изпращане към сървъра
    fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    })
    .then(res => {
        if (!res.ok) throw new Error("Сървърът не работи");
        return res.json();
    })
    .then(data => {
        successMessage.textContent = "Продуктът е добавен успешно!";
        form.reset();
        
        // Скриваме съобщението след 3 секунди
        setTimeout(() => {
            successMessage.textContent = "";
        }, 3000);
    })
    .catch(err => {
        errorMessage.textContent = "Грешка: Уверете се, че JSON Server е пуснат!";
        console.error(err);
    });
});