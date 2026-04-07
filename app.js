document.addEventListener('DOMContentLoaded', function() {

    const swiper = new Swiper(".mySwiper_about", {
        // Навигация
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        // Скроллбар
        scrollbar: {
            el: ".swiper-scrollbar",
            draggable: true,
            dragSize: '40'
        },
        // Основные настройки
        slidesPerView: 'auto',
        spaceBetween: 10,
        loop: false,
        // Эффекты
        effect: "slide",
        speed: 800,
    });


    // Получаем все кнопки вкладок
    const tabButtons = document.querySelectorAll('.tab-button');
    
    // Получаем все панели с содержимым
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    // Функция переключения вкладок
    function switchTab(tabId) {
        // Удаляем класс active у всех кнопок
        tabButtons.forEach(button => {
            button.classList.remove('active');
        });
        
        // Удаляем класс active у всех панелей
        tabPanes.forEach(pane => {
            pane.classList.remove('active');
        });
        
        // Добавляем класс active выбранной кнопке
        const activeButton = document.querySelector(`.tab-button[data-tab="${tabId}"]`);
        if (activeButton) {
            activeButton.classList.add('active');
        }
        
        // Добавляем класс active выбранной панели
        const activePane = document.getElementById(tabId);
        if (activePane) {
            activePane.classList.add('active');
        }
    }
    
    // Добавляем обработчики событий на каждую кнопку
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            switchTab(tabId);
        });
    });
});