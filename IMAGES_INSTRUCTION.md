# 🕷️ Инструкция по добавлению изображений пауков и паутины

## Где нужно заменить изображения:

### 1. **Логотип с паутинкой** (в файле `index.html`)

**Строка 15-19:**

```html
<div class="logo-weapon">
    <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3C10.9 3 10 3.9 10 5V8H7C5.9 8 5 8.9 5 10V13H2C0.9 13 0 13.9 0 15S0.9 17 2 17H5V20C5 21.1 5.9 22 7 22H11C12.1 22 13 21.1 13 20V17H17C18.1 17 19 16.1 19 15S18.1 13 17 13H14V10C14 8.9 13.1 8 12 8V5C12 3.9 11.1 3 12 3Z"/>
    </svg>
</div>
```

**Заменить на:**

```html
<div class="logo-weapon">
    <img src="logo-spider-web.png" alt="Паутина" class="logo-weapon-img">
</div>
```

---

### 2. **Фоновая паутина** (в файле `index.html`)

**Строка 30-44:**

```html
<div class="spider-web">
    <svg viewBox="0 0 400 400">
        <g stroke="#00ff88" stroke-width="0.5" fill="none" opacity="0.3">
            <circle cx="200" cy="200" r="180"/>
            <circle cx="200" cy="200" r="140"/>
            <circle cx="200" cy="200" r="100"/>
            <circle cx="200" cy="200" r="60"/>
            <circle cx="200" cy="200" r="20"/>
            <path d="M200 20 L200 380"/>
            <path d="M20 200 L380 200"/>
            <path d="M54 54 L346 346"/>
            <path d="M346 54 L54 346"/>
        </g>
    </svg>
</div>
```

**Заменить на:**

```html
<div class="spider-web">
    <img src="background-spider-web.png" alt="Паутина на фоне" class="spider-web-img">
</div>
```

---

### 3. **Пауки в модальном окне** (в файле `index.html`)

**Строка 197-207:**

```html
<div class="spiders-container">
    <div class="spider spider-1">
        <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3C10.9 3 10 3.9 10 5V8H7C5.9 8 5 8.9 5 10V13H2C0.9 13 0 13.9 0 15S0.9 17 2 17H5V20C5 21.1 5.9 22 7 22H11C12.1 22 13 21.1 13 20V17H17C18.1 17 19 16.1 19 15S18.1 13 17 13H14V10C14 8.9 13.1 8 12 8V5C12 3.9 11.1 3 12 3Z"/>
        </svg>
    </div>
    <div class="spider spider-2">
        <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3C10.9 3 10 3.9 10 5V8H7C5.9 8 5 8.9 5 10V13H2C0.9 13 0 13.9 0 15S0.9 17 2 17H5V20C5 21.1 5.9 22 7 22H11C12.1 22 13 21.1 13 20V17H17C18.1 17 19 16.1 19 15S18.1 13 17 13H14V10C14 8.9 13.1 8 12 8V5C12 3.9 11.1 3 12 3Z"/>
        </svg>
    </div>
    <div class="spider spider-3">
        <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3C10.9 3 10 3.9 10 5V8H7C5.9 8 5 8.9 5 10V13H2C0.9 13 0 13.9 0 15S0.9 17 2 17H5V20C5 21.1 5.9 22 7 22H11C12.1 22 13 21.1 13 20V17H17C18.1 17 19 16.1 19 15S18.1 13 17 13H14V10C14 8.9 13.1 8 12 8V5C12 3.9 11.1 3 12 3Z"/>
        </svg>
    </div>
</div>
```

**Заменить на:**

```html
<div class="spiders-container">
    <div class="spider spider-1">
        <img src="spider1.png" alt="Паук 1" class="spider-img">
    </div>
    <div class="spider spider-2">
        <img src="spider2.png" alt="Паук 2" class="spider-img">
    </div>
    <div class="spider spider-3">
        <img src="spider3.png" alt="Паук 3" class="spider-img">
    </div>
</div>
```

---

## Как сохранить и загрузить изображения:

### Вариант 1: В одной папке с сайтом
1. Положи изображения в папку `Fixified portfolio`
2. Названия файлов должны быть такими:
   - `logo-spider-web.png` (для логотипа)
   - `background-spider-web.png` (для фона)
   - `spider1.png`
   - `spider2.png`
   - `spider3.png`

### Вариант 2: В подпапке
1. Создай папку `images` в `Fixified portfolio`
2. Положи изображения туда
3. Путь будет: `images/logo-spider-web.png`, `images/spider1.png`, и т.д.

### Вариант 3: В интернете
1. Загрузи изображения на сайт (imgur.com, dropbox, свой сервер)
2. Получи прямые ссылки
3. Используй их вместо локальных путей:
   ```html
   <img src="https://example.com/spider.png" alt="Паук">
   ```

---

## Форматы изображений:
- ✅ **PNG** - лучший формат для пауков (с прозрачным фоном)
- ✅ **SVG** - можно, если есть векторные файлы
- ✅ **WEBP** - хороший формат, меньше вес
- ❌ Не используй JPEG (потеря прозрачности)

---

## После того как скинешь изображения:

Напиши мне, и я быстро заменю каракули на реальные изображения!

## Примеры названий файлов:
```
Fixified portfolio/
├── index.html
├── styles.css
├── script.js
├── README.md
├── logo-spider-web.png      ← Логотип с паутинкой
├── background-spider-web.png ← Фоновая паутина
└── images/
    ├── spider1.png
    ├── spider2.png
    └── spider3.png
```

---

Скинь изображения, и я сделаю всё быстро! 🕷️✨
