// Ждём когда вся страница загрузится
document.addEventListener('DOMContentLoaded', function() {
    
    // Находим все элементы
    const openModalBtn = document.querySelector('.open-modal');
    const closeModalBtn = document.querySelector('.close-modal-button');
    const modal = document.querySelector('.modal');
    
    console.log('Элементы найдены:', {
        openModalBtn: !!openModalBtn,
        closeModalBtn: !!closeModalBtn,
        modal: !!modal
    });
    
    // Открываем модальное окно при клике на кнопку (С ПРОВЕРКОЙ!)
    if (openModalBtn) {
        openModalBtn.addEventListener('click', function() {
            console.log('Открываем модальное окно');
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            
            setTimeout(() => {
                modal.classList.add('show');
            }, 10);
        });
    } else {
        console.error('Элемент openModalBtn не найден!');
    }
    
    // Закрываем модальное окно при клике на кнопку закрытия
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function() {
            console.log('Закрываем модальное окно');
            modal.classList.remove('show');
            
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 300);
        });
    } else {
        console.error('Элемент closeModalBtn не найден!');
    }
    
    // Закрываем модальное окно при клике вне его контента
    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.classList.remove('show');
                
                setTimeout(() => {
                    modal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }, 300);
            }
        });
    }
    
    // Закрываем модальное окно при нажатии Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal && modal.style.display === 'flex') {
            modal.classList.remove('show');
            
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 300);
        }
    });

    // Кнопка "Наверх"
    const scrollTopBtn = document.querySelector('.scroll-top');
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});