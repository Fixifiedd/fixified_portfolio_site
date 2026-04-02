# 📸 Инструкция по изменению скриншотов в модальном окне

## Где находятся скриншоты?

Скриншоты добавляются в **модальное окно** проекта. Это окно открывается при нажатии на кнопку "Подробнее" в карточке проекта.

## Как изменить скриншот

### Шаг 1: Найди тег модального окна

В файле `index.html` найди секцию модального окна (это должно быть перед тегом `<footer>`):

```html
<div class="modal" id="projectModal">
    <div class="modal-content">
        <div class="modal-header">
            ...
        </div>
        <div class="modal-body">
            <div class="modal-image-container">
                <div class="modal-image" id="modalImage">
                    <!-- Сюда добавляем скриншот -->
                </div>
            </div>
            ...
        </div>
    </div>
</div>
```

### Шаг 2: Замени SVG на изображение

Замените SVG-иконку на тег `<img>` с путем к твоему изображению:

**Было:**
```html
<div class="modal-image" id="modalImage">
    <svg width="200" height="200" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
    </svg>
</div>
```

**Стало:**
```html
<div class="modal-image" id="modalImage">
    <img src="путь_к_скриншоту.png" alt="Скриншот проекта fixifiedpotvis">
</div>
```

## Где разместить скриншоты?

Есть два варианта:

### Вариант 1: Внутри проекта
1. Создай папку `screenshots` рядом с `index.html`
2. Положи скриншоты туда (например: `screenshots/fixifiedpotvis.png`)
3. Укажи путь: `<img src="screenshots/fixifiedpotvis.png" ...>`

### Вариант 2: Относительный путь
1. Положи скриншоты рядом с `index.html`
2. Укажи путь: `<img src="fixifiedpotvis.png" ...>`

### Вариант 3: Абсолютный путь
1. Используй полный путь к файлу: `<img src="C:/Путь/к/файлу/скриншот.png" ...>`

## Изменение размера изображения

Если изображение слишком большое или маленькое, можно добавить стили:

```css
.modal-image img {
    max-width: 100%;
    max-height: 400px;
    object-fit: contain;
}
```

## Примеры путей

**Если скриншот рядом с HTML:**
```html
<img src="screenshot.png">
```

**Если скриншот в подпапке:**
```html
<img src="project-screenshots/fixifiedpotvis.png">
```

**Если скриншот в интернете:**
```html
<img src="https://example.com/images/screenshot.png">
```

## Как добавить несколько скриншотов

Если хочешь показать несколько скриншотов:

```html
<div class="modal-image-container">
    <img src="screenshot1.png" alt="Скриншот 1">
    <img src="screenshot2.png" alt="Скриншот 2">
</div>
```

И добавь CSS для отображения в ряд:
```css
.modal-image-container {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
    justify-content: center;
}

.modal-image-container img {
    max-width: 300px;
    border-radius: 10px;
    border: 2px solid var(--primary-color);
}
```

## Тестирование

1. Сохрани изменения в `index.html`
2. Открой сайт в браузере
3. Нажми "Подробнее" на проекте
4. Проверь, что скриншот отображается корректно

## Удаление скриншота

Чтобы удалить скриншот, просто верни SVG-иконку:
```html
<div class="modal-image" id="modalImage">
    <svg>...</svg>
</div>
```

---

Пиши, если возникнут проблемы! 🚀
