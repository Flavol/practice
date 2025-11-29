   // Анимация печатающегося текста
        function typeWriter(text, element, speed, callback) {
            let i = 0;
            element.innerHTML = ''; // Очищаем текст
            
            function type() {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                } else {
                    
                    if (callback) callback();
                }
            }
            
            type();
        }

        // Запуск анимации при загрузке страницы
        document.addEventListener('DOMContentLoaded', function() {
            const animatedText = document.getElementById('animatedText');
            const fullText = "Раскройте тайны игр с MysteryGame";
            const typingSpeed = 4000 / fullText.length; // Рассчитываем скорость для 4 секунд
            
            // Запускаем анимацию текста
            typeWriter(fullText, animatedText, typingSpeed);

            // Управление темами
            const themeToggle = document.getElementById('themeToggle');
            const themeIcon = themeToggle.querySelector('i');
            
            // Проверяем сохраненную тему или системные настройки
            const savedTheme = localStorage.getItem('theme');
            const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            
            // Устанавливаем начальную тему
            if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
                document.documentElement.setAttribute('data-theme', 'dark');
                themeIcon.className = 'fas fa-sun';
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                themeIcon.className = 'fas fa-moon';
            }
            
            // Обработчик переключения темы
            themeToggle.addEventListener('click', () => {
                const currentTheme = document.documentElement.getAttribute('data-theme');
                
                if (currentTheme === 'light') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                    themeIcon.className = 'fas fa-sun';
                    localStorage.setItem('theme', 'dark');
                } else {
                    document.documentElement.setAttribute('data-theme', 'light');
                    themeIcon.className = 'fas fa-moon';
                    localStorage.setItem('theme', 'light');
                }
            });
            
            // Следим за изменениями системных настроек
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!localStorage.getItem('theme')) {
                    if (e.matches) {
                        document.documentElement.setAttribute('data-theme', 'dark');
                        themeIcon.className = 'fas fa-sun';
                    } else {
                        document.documentElement.setAttribute('data-theme', 'light');
                        themeIcon.className = 'fas fa-moon';
                    }
                }
            });

            // Добавляем обработчики для кнопок "Купить"
            const buyButtons = document.querySelectorAll('.game-card .btn-primary');
            buyButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const gameTitle = this.closest('.game-card').querySelector('.game-title').textContent;
                    alert(`Вы добавили "${gameTitle}" в корзину!`);
                });
            });
            
            // Обработчик для формы подписки
            const newsletterForm = document.querySelector('.newsletter-form');
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const email = this.querySelector('input').value;
                if(email) {
                    alert(`Спасибо за подписку! На адрес ${email} отправлено подтверждение.`);
                    this.reset();
                }
            });

            // Функция для перезапуска анимации (например, при возврате на страницу)
            function restartAnimation() {
                const animatedText = document.getElementById('animatedText');
                if (animatedText) {
                    typeWriter(fullText, animatedText, typingSpeed);
                }
            }

            // Перезапускаем анимацию при возврате на страницу (опционально)
            document.addEventListener('visibilitychange', function() {
                if (!document.hidden) {
                    // Небольшая задержка перед перезапуском
                    setTimeout(restartAnimation, 1000);
                }
            });
        });


