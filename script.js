// Ждём когда вся страница загрузится
document.addEventListener('DOMContentLoaded', function() {
    
    // Находим все элементы
    const openModalBtn = document.querySelector('.open-modal');
    const closeModalBtn = document.querySelector('.close-modal-button');
    const modal = document.querySelector('.modal');
    
    // Открываем модальное окно при клике на кнопку
    openModalBtn.addEventListener('click', function() {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Блокируем прокрутку фона
        
        // Добавляем класс для анимации после отображения
        setTimeout(() => {
            modal.classList.add('show');
        }, 10);
    });
    
    // Закрываем модальное окно при клике на кнопку закрытия
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            modal.classList.remove('show');
            
            // Ждём окончания анимации и скрываем
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 300); // 300ms = длительность анимации
        });
    } else {
        console.error('Элемент closeModalBtn не найден! Проверь селектор.');
    }
    
    // Закрываем модальное окно при клике вне его контента
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.classList.remove('show');
            
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 300);
        }
    });
    
    // Закрываем модальное окно при нажатии Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'flex') {
            modal.classList.remove('show');
            
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 300);
        }
    });

});
document.querySelector('.scroll-top').onclick = func1;

function func1() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}
