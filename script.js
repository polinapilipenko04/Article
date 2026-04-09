// При загрузке страницы показываем главную
показатьГлавную();

// Функция: показать главную страницу со списком статей
function показатьГлавную() {
    document.getElementById('главная').style.display = 'block';
    document.getElementById('форма').style.display = 'none';
    document.getElementById('статья').style.display = 'none';
    показатьВсеСтатьи();
}

// Функция: показать форму для написания статьи
function показатьФорму() {
    document.getElementById('главная').style.display = 'none';
    document.getElementById('форма').style.display = 'block';
    document.getElementById('статья').style.display = 'none';
    // Очищаем форму
    document.getElementById('статьяФорма').reset();
}

// Функция: показать все статьи на главной
function показатьВсеСтатьи() {
    var контейнер = document.getElementById('списокСтатей');
    var сообщение = document.getElementById('нетСтатей');
    контейнер.innerHTML = ''; // Очищаем контейнер

    // Получаем статьи из памяти браузера
    var статьи = получитьСтатьи();

    // Если статей нет, показываем сообщение
    if (статьи.length === 0) {
        сообщение.style.display = 'block';
        return;
    }
    
    сообщение.style.display = 'none';

    // Проходимся по каждой статье (новые сверху)
    for (var i = статьи.length - 1; i >= 0; i--) {
        var статья = статьи[i];
        
        // Создаем карточку статьи
        var карточка = document.createElement('div');
        карточка.className = 'статья-карточка';
        
        // Заполняем карточку содержимым
        карточка.innerHTML = 
            '<h3><a href="#" onclick="открытьСтатью(' + статья.id + ')">' + статья.заголовок + '</a></h3>' +
            '<div class="инфо">' +
                'Автор: ' + статья.автор + ' | ' +
                статья.дата +
            '</div>' +
            '<div>' + создатьТеги(статья.теги) + '</div>' +
            '<button class="удалить" onclick="удалитьСтатью(' + статья.id + ')">Удалить</button>';
        
        // Добавляем карточку на страницу
        контейнер.appendChild(карточка);
    }
}

// Функция: создать HTML для тегов
function создатьТеги(теги) {
    var результат = '';
    for (var i = 0; i < теги.length; i++) {
        результат += '<span class="тег">' + теги[i] + '</span> ';
    }
    return результат;
}

// Функция: опубликовать статью
function опубликовать(событие) {
    событие.preventDefault(); // Чтобы страница не перезагружалась

    // Получаем данные из формы
    var заголовок = document.getElementById('заголовок').value;
    var автор = document.getElementById('автор').value;
    var текст = document.getElementById('текст').value;
    var тегиСтрока = document.getElementById('теги').value;

    // Разбиваем теги по запятым
    var теги = тегиСтрока.split(',').map(function(тег) {
        return тег.trim();
    }).filter(function(тег) {
        return тег.length > 0;
    });

    // Создаем новую статью
    var статьи = получитьСтатьи();
    var новаяСтатья = {
        id: Date.now(), // Уникальный id на основе времени
        заголовок: заголовок,
        автор: автор,
        текст: текст,
        теги: теги,
        дата: new Date().toLocaleDateString('ru-RU')
    };

    // Добавляем статью в массив
    статьи.push(новаяСтатья);

    // Сохраняем в память браузера
    сохранитьСтатьи(статьи);

    // Возвращаемся на главную
    показатьГлавную();
}

// Функция: открыть одну статью
function открытьСтатью(id) {
    // Получаем все статьи
    var статьи = получитьСтатьи();
    
    // Ищем нужную статью
    var нужнаяСтатья = null;
    for (var i = 0; i < статьи.length; i++) {
        if (статьи[i].id === id) {
            нужнаяСтатья = статьи[i];
            break;
        }
    }

    if (нужнаяСтатья) {
        // Скрываем всё, показываем статью
        document.getElementById('главная').style.display = 'none';
        document.getElementById('статья').style.display = 'block';
        document.getElementById('форма').style.display = 'none';
        
        // Заполняем страницу текстом статьи
        document.getElementById('текстСтатьи').innerHTML = 
            '<div class="полная-статья">' +
                '<h2>' + нужнаяСтатья.заголовок + '</h2>' +
                '<div class="инфо">' +
                    'Автор: ' + нужнаяСтатья.автор + ' | ' +
                    нужнаяСтатья.дата +
                '</div>' +
                '<div>' + создатьТеги(нужнаяСтатья.теги) + '</div>' +
                '<p>' + нужнаяСтатья.текст + '</p>' +
            '</div>';
    }
}

// Функция: удалить статью
function удалитьСтатью(id) {
    if (confirm('Вы уверены, что хотите удалить эту статью?')) {
        var статьи = получитьСтатьи();
        // Оставляем только те статьи, у которых id не совпадает
        статьи = статьи.filter(function(статья) {
            return статья.id !== id;
        });
        сохранитьСтатьи(статьи);
        показатьВсеСтатьи();
    }
}

// Функция: получить статьи из памяти браузера
function получитьСтатьи() {
    var данные = localStorage.getItem('мойБлогСтатьи');
    if (данные) {
        return JSON.parse(данные);
    }
    return [];
}

// Функция: сохранить статьи в память браузера
function сохранитьСтатьи(статьи) {
    localStorage.setItem('мойБлогСтатьи', JSON.stringify(статьи));
}
