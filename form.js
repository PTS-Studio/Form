(function() {
    // ==================== ЛОКАЦИИ КАРТЫ ДНЯ ====================
    const locations = [
        { id: 'home', icon: '', name: 'Дом' },
        { id: 'entrance', icon: '', name: 'Подъезд' },
        { id: 'road', icon: '', name: 'Дорога' },
        { id: 'work', icon: '', name: 'Работа' },
        { id: 'window', icon: '', name: 'Окно' },
        { id: 'evening', icon: '', name: 'Вечер' },
        { id: 'pulse', icon: '', name: 'Оценка' }
    ];

    // ==================== ДАННЫЕ (17 пар строго по осям радара) ====================
    const cardQuestions = [
        // 0: Люди / Техника
        {
            location: 'road',
            situation: 'Нужно срочно решить проблему в другой части города:',
            left: 'Еду на место, чтобы решить лично',
            right: 'Подключаюсь удаленно и помогаю'
        },
        // 1: Физический труд / Сидячая работа
        {
            location: 'entrance',
            situation: 'Ты выходишь из подъезда. Куда лежит твой путь?',
            left: 'На объект или мастерскую — работать руками полезно!',
            right: 'За стол с ноутбуком в тихом кабинете (на весь рабочий день)'
        },
        // 2: Технологический фронтир / Классика, ручной труд
        {
            location: 'entrance',
            situation: 'По дороге сломался рабочий инструмент. Как чинишь?',
            left: 'Прошу нейросеть помочь в текущей проблеме - быстро и результативно.',
            right: 'Попробую самостоятельно решить проблему - дольше, но зато буду помнить все до деталей.'
        },
        // 3: Креативная индустрия / Рутина
        {
            location: 'work',
            situation: 'На столе две папки с задачами. Что выбрать?',
            left: 'Придумать концепцию и дизайн с нуля',
            right: 'Сверить таблицы, и навести порядок в базе'
        },
        // 4: Свободный график / Стабильность
        {
            location: 'home',
            situation: 'Как начинается твой день?',
            left: 'Просыпаюсь без будильника / сам планирую график',
            right: 'Ранний подъем, четкое расписание по часам'
        },
        // 5: Творческий поиск / Понятная работа
        {
            location: 'work',
            situation: 'Заказчик сам не знает, чего хочет. Твои действия?',
            left: 'Ищу нестандартное решение методом проб и ошибок',
            right: 'Запрашиваю четкое ТЗ'
        },
        // 6: Инициативность, руководство / Исполнительность
        {
            location: 'work',
            situation: 'В проекте случился форс-мажор, все в панике:',
            left: 'Беру ответственность на себя и раздаю задачи команде',
            right: 'Жду указаний руководителя и четко делаю свой участок'
        },
        // 7: Духовное развитие / Карьера
        {
            location: 'evening',
            situation: 'Рабочий день окончен. Куда направляешься?',
            left: 'В парк или смотреть/читать любимые статьи/видео',
            right: 'Изучу планы развития ради новой должности'
        },
        // 8: Мастерство / Продуктивность
        {
            location: 'work',
            situation: 'До сдачи проекта остался час. Что выберешь?',
            left: 'Доделывать одну деталь до идеала, даже если не успею остальное',
            right: 'Сдать 10 готовых рабочих версий «на четверку», закрыв объем'
        },
        // 9: Гуманитарные направления / Точные науки
        {
            location: 'work',
            situation: 'Как ты доказываешь свою позицию на совещании?',
            left: 'Яркой историей, психологией и пониманием людей',
            right: 'Сухими графиками, формулами и статистикой'
        },
        // 10: Спонтанность / Регламент
        {
            location: 'home',
            situation: 'Внезапно отменилась главная встреча утра:',
            left: 'Придумаю что-то интересное по ходу дня',
            right: 'Открою запасной план — всё должно идти по регламенту'
        },
        // 11: Общественная деятельность / Заработок, прибыль
        {
            location: 'road',
            situation: 'В пути предлагают два заказа на выбор. Какой возьмешь?',
            left: 'Помочь социальному проекту / сделать полезное дело для города',
            right: 'Закрыть коммерческую сделку (даже если неделя впереди) и получить деньги!'
        },
        // 12: Вдумчивость / Массовый продукт
        {
            location: 'window',
            situation: 'Смотришь в окно и думаешь о будущем продукта',
            left: 'Создавать штучный, глубокий продукт для узкого круга людей',
            right: 'Запускать массовый продукт на миллионную аудиторию'
        },
        // 13: Перфекционизм на одном месте / Планомерная ротация
        {
            location: 'evening',
            situation: 'Последний вопрос перед сном: кем видишь себя через 5 лет?',
            left: 'Главным специалистом в своей сфере',
            right: 'Попробовал себя в разных ролях и постоянно меняю задачи'
        },
        // 14: Самостоятельность / Командная работа
        {
            location: 'work',
            situation: 'Прилетела сложная ОГРОМНАЯ задача. Как будешь делать?',
            left: 'Разберусь сам от начала до конца, отвечая за результат',
            right: 'Соберу команду для совместного решения и разделю роли'
        },
        // 15: Работа в одиночку / Коллективизм
        {
            location: 'work',
            situation: 'Как выглядит твое идеальное рабочее пространство?',
            left: 'Закрытый кабинет — никто не отвлекает',
            right: 'Общий зал, постоянное живое общение и атмосфера коллектива'
        },
        // 16: Краткосрочные проекты / Долгосрочные проекты
        {
            location: 'window',
            situation: 'Какой ритм тебе ближе?',
            left: 'Быстрые спринты на 2 недели: сделал, увидел результат и дальше',
            right: 'Строить один фундаментальный проект годами'
        }
    ];

    const dayFlowOrder = [
        4, 10,                  // Дом (Утро)
        1, 2,                   // Подъезд (Выход)
        0, 11,                  // Разъезды (В пути)
        3, 5, 6, 8, 9, 14, 15,  // Работа (Офис/Дела)
        12, 16,                 // Окно (Перерыв)
        7, 13                   // Вечер (Итоги)
    ];

    const sliderQuestions = [
        {
            text: "Насколько ты вовлечен(а) в работу и чувствуешь мотивацию?",
            options: ["Совсем не вовлечен", "Скорее нет", "Нейтрально", "Скорее да", "Полностью вовлечен"]
        },
        {
            text: "Чувствуешь ли ты психологическую безопасность – можно высказать мнение, ошибиться, попросить помощи без страха осуждения?",
            options: ["Никогда", "Редко", "Иногда", "Часто", "Всегда"]
        },
        {
            text: "Как ты оцениваешь общую атмосферу в команде?",
            options: ["Токсичная / напряженная", "Холодная / формальная", "Нейтральная", "Дружелюбная / поддерживающая", "Вдохновляющая / энергичная"]
        },
        {
            text: "Насколько текущая рабочая нагрузка соответствует твоим возможностям?",
            options: ["Сильно перегружена", "Чуть перегружена", "В самый раз", "Чуть недогружен", "Сильно недогружен"]
        },
        {
            text: "Понятны ли приоритеты и цели работы?",
            options: ["Совсем непонятны", "Скорее нет", "Частично", "В основном да", "Абсолютно ясны"]
        },
        {
            text: "Каково качество обратной связи от руководителя?",
            options: ["Совсем неудовлетворительна", "Скорее неудовлетворительна", "Нейтральна", "Скорее удовлетворительна", "Полностью удовлетворительна"]
        },
        {
            text: "Чувствуешь ли ты ценность результатов своей работы?",
            options: ["Совсем не чувствую", "Скорее нет", "Иногда", "Часто", "Постоянно"]
        },
        {
            text: "Чувствуешь ли ты признание за свои достижения (от руководителя, коллег, компании)?",
            options: ["Совсем нет", "Скорее нет", "Нейтрально", "Скорее да", "Очень чувствую"]
        },
        {
            text: "Насколько вероятно, что ты порекомендуешь нашу команду/компанию как хорошее место для работы?",
            options: ["Точно нет", "Скорее нет", "Меньше народа больше кислорода", "Скорее да", "Обязательно порекомендую"]
        }
    ];

    const textQuestions = [
        { text: "Что в нашей команде/процессах/атмосфере радует больше всего?", placeholder: "Напишите, что вас радует..." },
        { text: "Что бы ты изменил(а) или улучшил(а) в первую очередь?", placeholder: "Ваши предложения..." },
        { text: "Есть ли что-то, о чём сложно говорить открыто, но хотелось бы, чтобы руководство знало?", placeholder: "Здесь можно написать анонимно..." }
    ];

    // Пути для карточек — строго по индексам cardQuestions (0..16)
    // Каждый элемент: [левая картинка, правая картинка]
    const cardImages = [
        // 0: Люди / Техника                    (шаг 5)
        ["images/9.png", "images/10.png"],
        // 1: Физический труд / Сидячая работа  (шаг 3)
        ["images/5.png", "images/6.png"],
        // 2: Технологический фронтир / Классика (шаг 4)
        ["images/7.png", "images/8.png"],
        // 3: Креативная индустрия / Рутина     (шаг 7)
        ["images/13.png", "images/14.png"],
        // 4: Свободный график / Стабильность   (шаг 1)
        ["images/2.png", "images/1.png"],
        // 5: Творческий поиск / Понятная работа (шаг 8)
        ["images/15.png", "images/16.png"],
        // 6: Инициативность / Исполнительность (шаг 9)
        ["images/17.png", "images/18.png"],
        // 7: Духовное развитие / Карьера       (шаг 16)
        ["images/31.png", "images/32.png"],
        // 8: Мастерство / Продуктивность       (шаг 10)
        ["images/19.png", "images/20.png"],
        // 9: Гуманитарные / Точные науки       (шаг 11)
        ["images/21.png", "images/22.png"],
        // 10: Спонтанность / Регламент         (шаг 2)
        ["images/3.png", "images/4.png"],
        // 11: Общественная деятельность / Заработок (шаг 6)
        ["images/11.png", "images/12.png"],
        // 12: Вдумчивость / Массовый продукт   (шаг 14)
        ["images/27.png", "images/28.png"],
        // 13: Перфекционизм / Ротация          (шаг 17)
        ["images/33.png", "images/34.png"],
        // 14: Самостоятельность / Командная    (шаг 12)
        ["images/23.png", "images/24.png"],
        // 15: Работа в одиночку / Коллективизм (шаг 13)
        ["images/25.png", "images/26.png"],
        // 16: Краткосрочные / Долгосрочные     (шаг 15)
        ["images/29.png", "images/30.png"]
    ];

    // ==================== СОСТОЯНИЕ ====================
    const totalQuestions = dayFlowOrder.length + sliderQuestions.length + textQuestions.length;
    let currentIndex = 0;

    const cardAnswers = new Array(cardQuestions.length).fill(null);
    const sliderAnswers = new Array(sliderQuestions.length).fill(null);
    const textAnswers = new Array(textQuestions.length).fill('');

    const questionTitle = document.getElementById('questionTitle');
    const dynamicContent = document.getElementById('dynamicContent');
    const nextBtn = document.getElementById('nextBtn');
    const backBtn = document.getElementById('backBtn');
    const progressText = document.getElementById('progressText');
    const progressFill = document.getElementById('progressFill');
    const questionScreen = document.getElementById('questionScreen');
    const resultScreen = document.getElementById('resultScreen');
    const resultSubtitle = document.getElementById('resultSubtitle');
    const radarWrapper = document.getElementById('radarWrapper');
    const resultDetails = document.getElementById('resultDetails');
    const restartBtn = document.getElementById('restartBtn');
    const progressArea = document.getElementById('progressArea');
    const dayMapEl = document.getElementById('dayMap');

    // ==================== ОТРИСОВКА КАРТЫ ДНЯ ====================
    function renderDayMap(activeLocId) {
        if (!dayMapEl) return;
        dayMapEl.innerHTML = '';
        let passedActive = false;

        locations.forEach((loc) => {
            const node = document.createElement('div');
            node.className = 'map-node';

            if (loc.id === activeLocId) {
                node.classList.add('active');
                passedActive = true;
            } else if (!passedActive) {
                node.classList.add('completed');
            }

            node.innerHTML = `<div class="map-dot">${loc.icon}</div><div class="map-label">${loc.name}</div>`;

            node.addEventListener('click', () => {
                if (loc.id === 'pulse') {
                    currentIndex = dayFlowOrder.length;
                } else {
                    const targetFlowIdx = dayFlowOrder.findIndex(qIdx => cardQuestions[qIdx].location === loc.id);
                    if (targetFlowIdx !== -1) currentIndex = targetFlowIdx;
                }
                renderCurrentQuestion();
            });

            dayMapEl.appendChild(node);
        });

        // Плавная прокрутка к активной точке на мобильных экранах
        setTimeout(() => {
            const activeNode = dayMapEl.querySelector('.map-node.active');
            if (activeNode && dayMapEl.scrollWidth > dayMapEl.clientWidth) {
                activeNode.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }
        }, 50);
    }

    function getPlaceholderIcon(index, side) {
        const icons = ['', '', '', '', '', '', '', ''];
        return icons[(index + (side === 'left' ? 0 : 3)) % icons.length];
    }

    function updateProgress() {
        const current = currentIndex + 1;
        progressText.textContent = `Шаг ${current} / ${totalQuestions}`;
        const percent = ((current - 1) / totalQuestions) * 100;
        progressFill.style.width = `${percent}%`;
    }

    function updateBackBtn() {
        backBtn.disabled = (currentIndex === 0);
    }

    function autoAdvance() {
        if (currentIndex < totalQuestions - 1) {
            currentIndex++;
            renderCurrentQuestion();
        } else {
            showResults();
        }
    }

    // ==================== КАРТОЧКИ (СИТУАЦИИ ДНЯ) ====================
    function renderCardQuestion(flowIndex) {
        const realQIndex = dayFlowOrder[flowIndex];
        const qData = cardQuestions[realQIndex];
        const locObj = locations.find(l => l.id === qData.location);

        renderDayMap(qData.location);

        questionTitle.innerHTML = `<span style="font-size: 1.15rem; color: #173e52;">${qData.situation}</span>`;

        dynamicContent.innerHTML = '';
        const wrapper = document.createElement('div');
        wrapper.className = 'cards-wrapper';

        const images = cardImages[realQIndex] || ['', ''];
        const leftCard = buildCard('left', qData.left, images[0], realQIndex);
        const rightCard = buildCard('right', qData.right, images[1], realQIndex);

        const saved = cardAnswers[realQIndex];
        if (saved === 'left') leftCard.classList.add('selected');
        if (saved === 'right') rightCard.classList.add('selected');

        wrapper.appendChild(leftCard);
        wrapper.appendChild(rightCard);
        dynamicContent.appendChild(wrapper);

        nextBtn.disabled = !saved;
        updateProgress();
        updateBackBtn();
    }

    function buildCard(side, labelText, imageUrl, realQIndex) {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.side = side;

        const imgContainer = document.createElement('div');
        imgContainer.className = 'card-image-container';

        const renderPlaceholder = () => {
            imgContainer.innerHTML = '';
            const ph = document.createElement('div');
            ph.className = 'image-placeholder';
            ph.innerHTML = `<span>${getPlaceholderIcon(realQIndex, side)}</span><p>${labelText}</p>`;
            imgContainer.appendChild(ph);
        };

        if (imageUrl && imageUrl.trim() !== '') {
            const img = document.createElement('img');
            img.className = 'card-image';
            img.src = imageUrl;
            img.alt = labelText;
            img.loading = 'lazy';
            img.onerror = renderPlaceholder;
            imgContainer.appendChild(img);
        } else {
            renderPlaceholder();
        }

        const label = document.createElement('div');
        label.className = 'card-label';
        label.style.fontSize = '1.05rem';
        label.textContent = labelText;

        card.appendChild(imgContainer);
        card.appendChild(label);

        card.addEventListener('click', () => {
            cardAnswers[realQIndex] = side;
            dynamicContent.querySelectorAll('.card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            setTimeout(autoAdvance, 180);
        });

        return card;
    }

    // ==================== СЛАЙДЕР ====================
    function renderSliderQuestion(sIndex) {
        renderDayMap('pulse');
        const q = sliderQuestions[sIndex];
        questionTitle.innerHTML = `<span style="font-size: 1.1rem; color: #173e52;">${q.text}</span>`;

        dynamicContent.innerHTML = '';
        const wrapper = document.createElement('div');
        wrapper.className = 'slider-wrapper';

        const sliderContainer = document.createElement('div');
        sliderContainer.className = 'slider-container';

        const input = document.createElement('input');
        input.type = 'range';
        input.min = '0';
        input.max = '4';
        input.step = '1';
        const savedVal = sliderAnswers[sIndex];
        input.value = savedVal !== null ? savedVal : '2';

        const valueDisplay = document.createElement('div');
        valueDisplay.className = 'slider-value-display';
        const initialVal = savedVal !== null ? savedVal : 2;
        valueDisplay.textContent = q.options[initialVal];

        nextBtn.disabled = (savedVal === null);

        input.addEventListener('input', (e) => {
            const val = parseInt(e.target.value, 10);
            sliderAnswers[sIndex] = val;
            valueDisplay.textContent = q.options[val];
            nextBtn.disabled = false;
        });

        sliderContainer.appendChild(input);
        sliderContainer.appendChild(valueDisplay);
        wrapper.appendChild(sliderContainer);
        dynamicContent.appendChild(wrapper);

        updateProgress();
        updateBackBtn();
    }

    // ==================== ТЕКСТ ====================
    function renderTextQuestion(tIndex) {
        renderDayMap('pulse');
        const q = textQuestions[tIndex];
        questionTitle.innerHTML = `<span style="font-size: 1.1rem; color: #173e52;">${q.text}</span>`;

        dynamicContent.innerHTML = '';
        const wrapper = document.createElement('div');
        wrapper.className = 'textarea-wrapper';

        const textarea = document.createElement('textarea');
        textarea.placeholder = q.placeholder || 'Ваш ответ...';
        textarea.value = textAnswers[tIndex] || '';

        nextBtn.disabled = false;

        textarea.addEventListener('input', (e) => {
            textAnswers[tIndex] = e.target.value;
        });

        textarea.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                autoAdvance();
            }
        });

        wrapper.appendChild(textarea);
        dynamicContent.appendChild(wrapper);

        updateProgress();
        updateBackBtn();
    }

    // ==================== ОБЩАЯ ОТРИСОВКА ====================
    function renderCurrentQuestion() {
        const cardCount = dayFlowOrder.length;
        const sliderCount = sliderQuestions.length;

        if (currentIndex < cardCount) {
            renderCardQuestion(currentIndex);
        } else if (currentIndex < cardCount + sliderCount) {
            renderSliderQuestion(currentIndex - cardCount);
        } else {
            renderTextQuestion(currentIndex - cardCount - sliderCount);
        }
    }

    // ==================== РАДАР (С ВЫДЕЛЕНИЕМ ДОМИНИРУЮЩЕЙ ЧЕРТЫ) ====================
    function buildRadarData() {
        const normCard = (idx) => {
            const a = cardAnswers[idx];
            if (a === 'left') return 0;
            if (a === 'right') return 1;
            return 0.5;
        };
        const avgCard = (indices) => {
            const vals = indices.map(normCard);
            return vals.reduce((s, v) => s + v, 0) / vals.length;
        };

        return [
            { leftLabel: 'Люди', rightLabel: 'Техника', value: normCard(0) },
            { leftLabel: 'Физика', rightLabel: 'Сидячая', value: normCard(1) },
            { leftLabel: 'Креатив', rightLabel: 'Рутина', value: normCard(3) },
            { leftLabel: 'Свобода', rightLabel: 'Стабильность', value: normCard(4) },
            { leftLabel: 'Инициатива', rightLabel: 'Исполнительность', value: normCard(6) },
            { leftLabel: 'Духовное', rightLabel: 'Карьера', value: normCard(7) },
            { leftLabel: 'Одиночка', rightLabel: 'Команда', value: avgCard([14, 15]) },
            { leftLabel: 'Мастерство', rightLabel: 'Продуктивность', value: normCard(8) }
        ];
    }

    function drawRadar() {
        const data = buildRadarData();
        const N = data.length;
        const isMobile = window.innerWidth <= 600;

        // Увеличиваем внутренний холст с запасом по краям, чтобы длинные подписи не обрезались на телефоне
        const size = isMobile ? 540 : 520;
        const cx = size / 2;
        const cy = size / 2;
        const radius = isMobile ? size * 0.25 : size * 0.28;
        const labelRadius = radius + (isMobile ? 22 : 28);

        const angle = (i) => (-Math.PI / 2) + (2 * Math.PI * i) / N;
        const pt = (i, r) => [cx + Math.cos(angle(i)) * r, cy + Math.sin(angle(i)) * r];

        let grid = '';
        for (let level = 1; level <= 4; level++) {
            const r = radius * (level / 4);
            const pts = Array.from({ length: N }, (_, i) => pt(i, r).map(n => n.toFixed(1)).join(','));
            grid += `<polygon class="radar-grid" points="${pts.join(' ')}" />`;
        }

        let axes = '';
        for (let i = 0; i < N; i++) {
            const [x, y] = pt(i, radius);
            axes += `<line class="radar-axis" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" />`;
        }

        const dataPts = [];
        const dots = [];
        for (let i = 0; i < N; i++) {
            // Преобразуем 0..1 в радиус от центра:
            // Чтобы было наглядно, от 0.25 (выражен левый полюс) до 0.95 (выражен правый полюс)
            // Или используем "силу выраженности" от центра (0.5 = 0.55 радиуса, крайние = 0.95 радиуса)
            const rawVal = data[i].value;
            const visualRadiusFactor = 0.2 + rawVal * 0.75;
            const [x, y] = pt(i, radius * visualRadiusFactor);
            dataPts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
            dots.push(`<circle class="radar-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" />`);
        }
        const shape = `<polygon class="radar-shape" points="${dataPts.join(' ')}" />`;

        let labels = '';
        const fontSize = isMobile ? 12 : 11;

        for (let i = 0; i < N; i++) {
            const [x, y] = pt(i, labelRadius);
            const a = angle(i);
            const cos = Math.cos(a);
            const sin = Math.sin(a);
            let anchor = cos > 0.25 ? 'start' : (cos < -0.25 ? 'end' : 'middle');
            let baseline = sin > 0.5 ? 'hanging' : (sin < -0.5 ? 'auto' : 'middle');

            const val = data[i].value;
            const leftIsDominant = val < 0.45;
            const rightIsDominant = val > 0.55;

            // Формируем двухстрочную или выделенную подпись:
            // Доминирующая черта пишется крупно, ярко и с акцентом, противоположная — приглушенно
            let dominantText = '';
            let subText = '';

            if (leftIsDominant) {
                const pct = Math.round((1 - val) * 100);
                dominantText = `★ ${data[i].leftLabel} (${pct}%)`;
                subText = `vs ${data[i].rightLabel}`;
            } else if (rightIsDominant) {
                const pct = Math.round(val * 100);
                dominantText = `★ ${data[i].rightLabel} (${pct}%)`;
                subText = `vs ${data[i].leftLabel}`;
            } else {
                dominantText = `⚖️ Баланс (50%)`;
                subText = `${data[i].leftLabel} / ${data[i].rightLabel}`;
            }

            const dySecond = isMobile ? 15 : 14;
            labels += `
                <text class="radar-label" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" dominant-baseline="${baseline}" style="font-size: ${fontSize}px;">
                    <tspan x="${x.toFixed(1)}" dy="0" fill="#173e52" font-weight="800">${dominantText}</tspan>
                    <tspan x="${x.toFixed(1)}" dy="${dySecond}" fill="#7c96a8" font-weight="500" font-size="${fontSize - 1.5}px">${subText}</tspan>
                </text>
            `;
        }

        radarWrapper.innerHTML = `<svg class="radar-svg" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">${grid}${axes}${shape}${dots.join('')}${labels}</svg>`;
    }

    // Перерисовка радара при повороте экрана телефона
    window.addEventListener('resize', () => {
        if (!resultScreen.classList.contains('hidden')) {
            drawRadar();
        }
    });

    // ==================== ГЕНЕРАЦИЯ ПЕРСОНАЛЬНЫХ РЕКОМЕНДАЦИЙ ====================
    function buildRecommendations() {
        const recs = [];

        // 0: Люди (left) / Техника (right)
        if (cardAnswers[0] === 'right') {
            recs.push({
                icon: '',
                title: 'Живое общение и нетворкинг',
                text: 'Ты больше сфокусирован на себе. Если чувствуешь нехватку общения, попробуй участвовать в общественных мероприятиях или неформальных встречах команд.'
            });
        } else if (cardAnswers[0] === 'left') {
            recs.push({
                icon: '',
                title: 'Защита от эмоционального выгорания',
                text: 'Постоянный контакт с людьми забирает много энергии. Выделяй в расписании хотя бы 30–60 минут в день на тишину без звонков и переписок.'
            });
        }
        // 1: Физический труд (left) / Сидячая работа (right)
        if (cardAnswers[1] === 'right') {
            recs.push({
                icon: '',
                title: 'Движение и свежий воздух',
                text: 'При сидячем формате работы обязательно выходи на свежий воздух во время обеда или после смены и делай короткую разминку каждые 1,5–2 часа.'
            });
        } else if (cardAnswers[1] === 'left') {
            recs.push({
                icon: '',
                title: 'Восстановление физических сил',
                text: 'Активный труд на ногах требует качественного отдыха — следи за режимом сна и чередуй физическую нагрузку со спокойным восстановлением.'
            });
        }

        // 2: Технологический фронтир (left) / Цифровой детокс, ручной труд (right)
        if (cardAnswers[2] === 'left') {
            recs.push({
                icon: '',
                title: 'Регулярный цифровой детокс',
                text: 'Работа на острие технологий и постоянное освоение новых инструментов перегружают внимание. Устраивай вечера или выходные без экранов, уведомлений и новостных каналов.'
            });
        } else if (cardAnswers[2] === 'right') {
            recs.push({
                icon: '',
                title: 'Точечная автоматизация рутины',
                text: 'Классический и ручной подход дает глубокий контроль, но попробуй делегировать пару самых скучных повторяющихся задач нейросети или шаблонам — это освободит время.'
            });
        }

        // 3: Креатив (left) / Рутина (right)
        if (cardAnswers[3] === 'left') {
            recs.push({
                icon: '',
                title: 'Якоря структуры в творчестве',
                text: 'Креативный поток легко уводит в расфокус. Фиксируй идеи в одном месте и ставь себе понятные дедлайны для черновиков.'
            });
        } else if (cardAnswers[3] === 'right') {
            recs.push({
                icon: '',
                title: 'Глоток новизны',
                text: 'Четкие процессы дают стабильность, но могут притуплять интерес. Раз в неделю бери одну небольшую экспериментальную задачу вне привычного шаблона.'
            });
        }

        // 4: Свободный график (left) / Стабильность (right)
        if (cardAnswers[4] === 'left') {
            recs.push({
                icon: '',
                title: 'Границы между работой и отдыхом',
                text: 'При свободном графике работа часто расползается на весь день. Определи для себя четкий час, после которого ты закрываешь рабочие чаты.'
            });
        }

        // 6: Инициативность, руководство (left) / Исполнительность (right)
        if (cardAnswers[6] === 'left') {
            recs.push({
                icon: '',
                title: 'Делегирование без гиперконтроля',
                text: 'Ты готов брать ответственность в кризис, но не тащи всё на себе — доверяй коллегам их участки работы и чаще спрашивай их идеи.'
            });
        } else if (cardAnswers[6] === 'right') {
            recs.push({
                icon: '',
                title: 'Маленькие шаги к инициативе',
                text: 'Тебе комфортнее в понятной зоне ответственности, но не бойся предлагать улучшения в своем участке — твой взгляд изнутри очень ценен для команды.'
            });
        }

        // 7: Духовное развитие (left) / Карьера (right)
        if (cardAnswers[7] === 'right') {
            recs.push({
                icon: '',
                title: 'Баланс амбиций и личного ресурса',
                text: 'Фокус на карьерном росте дает отличные результаты, но не откладывай личные интересы и отдых «на потом», чтобы сохранить темп вдолгую.'
            });
        }

        // 8: Мастерство (left) / Продуктивность (right)
        if (cardAnswers[8] === 'left') {
            recs.push({
                icon: '',
                title: 'Правило «достаточно хорошо»',
                text: 'Стремление к идеалу делает твою работу штучной, но в рядовых задачах вовремя останавливай доработки, чтобы не выгорать из-за мелочей.'
            });
        }

        // 14 & 15: Одиночка (left) / Команда (right)
        if (cardAnswers[14] === 'left' && cardAnswers[15] === 'left') {
            recs.push({
                icon: '',
                title: 'Синхронизация с окружением',
                text: 'Ты максимально эффективен в автономном режиме. Чтобы не выпадать из контекста, периодически делись промежуточными результатами с коллегами или участвуй в общих встречах.'
            });
        }

        // Если ответов было мало и список пуст — даем базовый совет
        if (recs.length === 0) {
            recs.push({
                icon: '',
                title: 'Сохраняй свой баланс',
                text: 'Твои ответы показывают гибкость и умение адаптироваться под разные задачи. Продолжай прислушиваться к своему состоянию и чередовать нагрузку с отдыхом.'
            });
        }

        return recs;
    }

    // ==================== РЕЗУЛЬТАТЫ ====================
    function showResults() {
        questionScreen.classList.add('hidden');
        progressArea.classList.add('hidden');
        if (dayMapEl) dayMapEl.classList.add('hidden');
        resultScreen.classList.remove('hidden');

        // Скрываем подзаголовок с подсчетом "Карточки дня: 17/17 · Шкалы среды: 9/9"
        if (resultSubtitle) {
            resultSubtitle.textContent = '';
            resultSubtitle.classList.add('hidden');
        }

        drawRadar();

        let html = '';

        // 1. Блок персональных рекомендаций
        const recs = buildRecommendations();
        html += `<div><div class="result-section-title">Рекомендации для тебя</div>`;
        recs.forEach((r) => {
            html += `
                <div class="result-row" style="flex-direction: column; align-items: flex-start; gap: 0.3rem; padding: 0.75rem 0;">
                    <div style="font-weight: 700; color: #173e52; font-size: 0.98rem;">${r.icon} ${r.title}</div>
                    <div style="color: #4a6579; font-size: 0.9rem; line-height: 1.45;">${r.text}</div>
                </div>
            `;
        });
        html += `</div>`;

        // 2. Таблица выраженных черт (без заголовка "Твой профиль")
        html += `<div><div class="result-section-title">Ключевые черты</div>`;
        const radarData = buildRadarData();
        radarData.forEach((d) => {
            const val = d.value;
            let badgeText = '';
            let leftStyle = 'color: #6b8698;';
            let rightStyle = 'color: #6b8698;';

            if (val < 0.45) {
                const pct = Math.round((1 - val) * 100);
                badgeText = `${d.leftLabel} (${pct}%)`;
                leftStyle = 'font-weight: 700; color: #173e52; text-decoration: underline;';
            } else if (val > 0.55) {
                const pct = Math.round(val * 100);
                badgeText = `${d.rightLabel} (${pct}%)`;
                rightStyle = 'font-weight: 700; color: #173e52; text-decoration: underline;';
            } else {
                badgeText = 'Баланс (50/50)';
            }

            html += `
                <div class="result-row">
                    <span class="result-row-label">
                        <span style="${leftStyle}">${d.leftLabel}</span> ↔ <span style="${rightStyle}">${d.rightLabel}</span>
                    </span>
                    <span class="result-row-value">${badgeText}</span>
                </div>
            `;
        });
        html += `</div>`;

        // 3. Шкалы среды
        html += `<div><div class="result-section-title">Шкалы</div>`;
        sliderQuestions.forEach((q, idx) => {
            const val = sliderAnswers[idx];
            html += `<div class="result-row"><span class="result-row-label">${q.text}</span><span class="result-row-value">${val !== null ? q.options[val] : '—'}</span></div>`;
        });
        html += `</div>`;

        // 4. Открытые ответы
        html += `<div><div class="result-section-title">Открытые ответы</div>`;
        textQuestions.forEach((q, idx) => {
            const val = textAnswers[idx];
            html += `<div class="result-row"><span class="result-row-label">${q.text}</span><span class="result-row-value text-val">${val && val.trim() !== '' ? val : '—'}</span></div>`;
        });
        html += `</div>`;

        resultDetails.innerHTML = html;
    }

    function restartTest() {
        currentIndex = 0;
        cardAnswers.fill(null);
        sliderAnswers.fill(null);
        textAnswers.fill('');

        questionScreen.classList.remove('hidden');
        progressArea.classList.remove('hidden');
        if (dayMapEl) dayMapEl.classList.remove('hidden');
        resultScreen.classList.add('hidden');

        renderCurrentQuestion();
    }

    nextBtn.addEventListener('click', autoAdvance);
    backBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            renderCurrentQuestion();
        }
    });
    restartBtn.addEventListener('click', restartTest);

    renderCurrentQuestion();
})();
