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








 // Переключение табов
        document.addEventListener('DOMContentLoaded', function() {
            const tabBtns = document.querySelectorAll('.tab-btn');
            const tabContents = document.querySelectorAll('.tab-content');
            
            tabBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const tabId = btn.getAttribute('data-tab');
                    
                    // Убираем активный класс у всех кнопок и контента
                    tabBtns.forEach(b => b.classList.remove('active'));
                    tabContents.forEach(c => c.classList.remove('active'));
                    
                    // Добавляем активный класс текущей кнопке и контенту
                    btn.classList.add('active');
                    document.getElementById(tabId).classList.add('active');
                });
            });
            
            // Добавление игры в корзину
            const addToCartBtn = document.querySelector('.btn-primary.btn-lg');
            addToCartBtn.addEventListener('click', function() {
                const gameTitle = document.querySelector('.game-title').textContent;
                const gamePrice = document.querySelector('.price-main').textContent;
                
                // Здесь можно добать логику добавления в корзину
                alert(`"${gameTitle}" добавлена в корзину за ${gamePrice}`);
                
                // Меняем текст кнопки
                const originalHTML = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i> Добавлено';
                this.style.backgroundColor = '#28a745';
                
                // Возвращаем оригинальный вид через 2 секунды
                setTimeout(() => {
                    this.innerHTML = originalHTML;
                    this.style.backgroundColor = '';
                }, 2000);
            });
            
            // Добавление в избранное
            const wishlistBtn = document.querySelector('.btn-wishlist');
            wishlistBtn.addEventListener('click', function() {
                const heartIcon = this.querySelector('i');
                
                if (heartIcon.classList.contains('far')) {
                    heartIcon.classList.remove('far');
                    heartIcon.classList.add('fas');
                    this.style.color = '#dc3545';
                    alert('Игра добавлена в избранное');
                } else {
                    heartIcon.classList.remove('fas');
                    heartIcon.classList.add('far');
                    this.style.color = '';
                    alert('Игра удалена из избранного');
                }
            });
        });


        document.addEventListener('DOMContentLoaded', function() {
    const videoModal = document.getElementById('videoModal');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const posterContainer = document.getElementById('posterContainer');
    const playTrailerBtn = document.getElementById('playTrailerBtn');
    const videoPlayer = document.getElementById('videoPlayer');
    const videoOptions = document.querySelectorAll('.video-option');
    
    // Видео данные
    const videos = {
        trailer: {
            title: "Официальный трейлер",
            url: "https://www.youtube.com/embed/c0i88t0Kacs"
        }
    };
    
    let currentVideo = 'trailer';
    let currentIframe = null;
    
    // Функция для открытия модального окна
    function openVideoModal() {
        videoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        loadVideo(currentVideo);
    }
    
    // Функция для закрытия модального окна
    function closeVideoModal() {
        videoModal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Правильно останавливаем видео
        stopCurrentVideo();
    }
    
    // Функция для остановки текущего видео
    function stopCurrentVideo() {
        if (currentIframe) {
            try {
                // Способ 1: Используем YouTube API если доступен
                if (typeof YT !== 'undefined' && currentIframe.id && YT.get(currentIframe.id)) {
                    YT.get(currentIframe.id).stopVideo();
                }
                // Способ 2: Заменяем src на пустой
                currentIframe.src = '';
            } catch (e) {
                console.log('Ошибка при остановке видео:', e);
            }
            currentIframe = null;
        }
    }
    
    // Функция для загрузки видео
    function loadVideo(videoKey) {
        const videoData = videos[videoKey];
        if (!videoData) return;
        
        // Сначала останавливаем предыдущее видео
        stopCurrentVideo();
        
        // Обновляем заголовок
        const videoInfoTitle = document.querySelector('.video-info h3');
        if (videoInfoTitle) {
            videoInfoTitle.textContent = videoData.title;
        }
        
        // Создаем уникальный ID для iframe
        const videoId = `video-${Date.now()}`;
        
        // Создаем iframe БЕЗ автовоспроизведения
        videoPlayer.innerHTML = `
            <iframe 
                id="${videoId}"
                class="video-iframe"
                src="${videoData.url}?rel=0&showinfo=0&modestbranding=1"
                title="${videoData.title}"
                frameborder="0" 
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen>
            </iframe>
        `;
        
        // Сохраняем ссылку на текущий iframe
        currentIframe = document.getElementById(videoId);
        
        // Добавляем кнопку play
        addPlayButton(videoId, videoData.url);
        
        // Обновляем активную кнопку
        videoOptions.forEach(option => {
            if (option.dataset.video === videoKey) {
                option.classList.add('active');
            } else {
                option.classList.remove('active');
            }
        });
    }
    
    // Функция для добавления кнопки воспроизведения
    function addPlayButton(videoId, videoUrl) {
        // Удаляем старую кнопку если есть
        const oldBtn = document.querySelector('.video-play-overlay');
        if (oldBtn) oldBtn.remove();
        
        // Создаем оверлей с кнопкой play
        const playOverlay = document.createElement('div');
        playOverlay.className = 'video-play-overlay';
        playOverlay.innerHTML = `
            <button class="video-play-btn" data-video-id="${videoId}" data-video-url="${videoUrl}">
                <i class="fas fa-play"></i>
            </button>
        `;
        
        videoPlayer.appendChild(playOverlay);
        
        // Добавляем обработчик для кнопки play
        const playBtn = playOverlay.querySelector('.video-play-btn');
        playBtn.addEventListener('click', function() {
            startVideoPlayback(this.dataset.videoId, this.dataset.videoUrl);
            this.parentElement.style.display = 'none';
        });
    }
    
    // Функция для запуска воспроизведения
    function startVideoPlayback(videoId, videoUrl) {
        if (currentIframe) {
            // Меняем src с параметром autoplay=1
            currentIframe.src = `${videoUrl}?autoplay=1&rel=0&showinfo=0&modestbranding=1`;
        }
    }
    
    // Обработчики событий
    posterContainer.addEventListener('click', openVideoModal);
    playTrailerBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        openVideoModal();
    });
    
    modalOverlay.addEventListener('click', closeVideoModal);
    modalClose.addEventListener('click', closeVideoModal);
    
    // Закрытие по ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && videoModal.classList.contains('active')) {
            closeVideoModal();
        }
    });
    
    
    // Загрузка YouTube API для лучшего управления видео
    function loadYouTubeAPI() {
        const tag = document.createElement('script');
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }
    
    // Загружаем YouTube API
    loadYouTubeAPI();
});







document.querySelector('.game_one').addEventListener('click', function() {
    window.location.href = 'page1.html';
    window.location.href = 'page2.html';
    window.location.href = 'page3.html';
    window.location.href = 'page4.html';
    window.location.href = 'page5.html';
    window.location.href = 'page6.html';
    window.location.href = 'page7.html';
    window.location.href = 'page8.html';
    window.location.href = 'page9.html';

});



