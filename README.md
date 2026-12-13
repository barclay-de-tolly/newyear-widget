# Кнопка «До Нового года» со снегопадом

Готовый виджет для любого сайта: капсула с обратным отсчётом дней до Нового года
и переключателем снега прямо в кнопке. Самостоятельный, переиспользуемый компонент:
один JS-файл, ноль зависимостей.

- **Демо и инструкция:** откройте `index.html` в браузере.
- **Минимальный пример:** `example.html` — пустая страница с одной строкой подключения.
- **Сам виджет:** `newyear-widget.js` — один файл, без зависимостей.
- **Оформление демо-страницы:** `demo.css` (для самого виджета не нужен).
- **Лицензия:** `LICENSE` (MIT).

## Что умеет

| Возможность | Детали |
| --- | --- |
| Отсчёт до Нового года | До 1 января следующего года по локальному времени браузера, пересчёт каждую секунду |
| Точный отсчёт | Клик по тексту кнопки раскрывает дни, часы, минуты и секунды |
| Снегопад | Canvas 2D, 30–180 снежинок в зависимости от площади экрана |
| Переключатель снега | Снежинка внутри кнопки: выключает и включает снег, состояние сохраняется |
| Позиция | Четыре угла экрана через `data-position` |
| Доступность | `aria-pressed`, `aria-expanded`, закрытие по `Esc`, видимый фокус, `prefers-reduced-motion` |
| Производительность | Один файл 25 КБ (7 КБ в gzip), пауза анимации в неактивной вкладке, DPR не выше 2 |

## Быстрый старт

1. Скопируйте `newyear-widget.js` в корень сайта или в `/assets/js/`.
2. Вставьте перед закрывающим `</body>`:

```html
<script src="/newyear-widget.js" defer
        data-ny-widget
        data-position="bottom-right"></script>
```

3. Обновите страницу. Отдельные CSS, шрифты и картинки не нужны — виджет создаёт всё сам.

Атрибут `data-ny-widget` обязателен: по нему скрипт находит тег с настройками.
Если файл переименован или лежит в другой папке — поправьте `src`.

## Настройки

Все параметры задаются data-атрибутами на теге скрипта.

| Атрибут | По умолчанию | Описание |
| --- | --- | --- |
| `data-position` | `bottom-right` | `bottom-right`, `bottom-left`, `top-right`, `top-left` |
| `data-snow` | `on` | Начальное состояние снега (`off` — выключен, пока пользователь не включит) |
| `data-remember` | `on` | `off` — не сохранять выбор снега в `localStorage` |
| `data-label` | `До Нового года` | Подпись над числом |
| `data-accent` | `#0d5c46` | Основной цвет капсулы |
| `data-accent-2` | `#062a22` | Второй цвет градиента |
| `data-gold` | `#ffd479` | Акцентный цвет: единица измерения, перечёркивание снежинки |
| `data-flake-color` | `#ffffff` | Цвет снежинок (для светлых сайтов: `#7ba7dc`) |
| `data-z` | `2147483000` | `z-index` кнопки; слой снега рисуется на два уровня ниже |

Пример с кастомной темой:

```html
<script src="/assets/js/newyear-widget.js" defer
        data-ny-widget
        data-position="bottom-left"
        data-label="До 2027 года"
        data-accent="#123a6b"
        data-accent-2="#081a33"
        data-gold="#9cc4ff"
        data-flake-color="#cfe2ff"></script>
```

## JavaScript API

```js
NYWidget.toggleSnow();     // включить / выключить снегопад
NYWidget.setSnow(false);   // только выключить
NYWidget.isSnowing();      // true | false
NYWidget.setFlakeColor("#6f9fd8"); // цвет снежинок, например при смене темы
NYWidget.openPanel();      // раскрыть точный отсчёт
NYWidget.closePanel();     // закрыть
NYWidget.refresh();        // пересчитать дни
NYWidget.destroy();        // убрать виджет: DOM, canvas, таймеры, обработчики
```

Виджет один на страницу: повторная загрузка скрипта не создаёт вторую кнопку.
После `destroy()` повторное подключение скрипта снова работает — это удобно для SPA.

## WordPress

В `functions.php` дочерней темы:

```php
<?php
add_action('wp_footer', function () {
    $url = get_stylesheet_directory_uri() . '/js/newyear-widget.js';
    ?>
    <script src="<?php echo esc_url($url); ?>" defer data-ny-widget></script>
    <?php
});
```

Без правки кода подойдёт плагин WPCode (или «Insert Headers and Footers»):
вставьте HTML-тег скрипта в футер.

## Tilda

Блок **T123 «HTML-код»** → вставьте тег скрипта → «Показывать на всех страницах».
Файл загрузите в «Файлы» Tilda и подставьте прямую ссылку:

```html
<script src="https://ваш-сайт.ru/newyear-widget.js" defer data-ny-widget></script>
```

## Bitrix

В `footer.php` шаблона сайта, файл — в `/bitrix/templates/ваш_шаблон/js/`:

```php
<script src="<?= SITE_TEMPLATE_PATH ?>/js/newyear-widget.js" defer data-ny-widget></script>
```

## Joomla

Joomla 4/5. Загрузите файл через **Система → Медиа-менеджер** в `/images/`
(или по FTP в `/media/`), затем вставьте тег в `templates/ВАШ_ШАБЛОН/index.php`
перед `</body>`:

```php
<script src="<?php echo \Joomla\CMS\Uri\Uri::root(); ?>images/newyear-widget.js"
        defer data-ny-widget></script>
```

Без правки шаблона: создайте модуль **«Пользовательский HTML»**
(Контент → Модули сайта), переключите редактор на «Нет», вставьте тег скрипта
и опубликуйте модуль в позиции подвала (`footer`, `debug` или другой в вашем шаблоне).

- Joomla 3: используйте `JUri::root()` вместо `Uri::root()`.
- Если визуальный редактор вырезает код, разрешите HTML:
  **Global Configuration → Text Filters → No Filtering** для нужной группы.
- После изменений очистите кеш: **Система → Очистка кеша**.

## React / Next / Vue / Svelte

Монтируйте скрипт после отрисовки и удаляйте виджет при размонтировании:

```jsx
import { useEffect } from "react";

export default function NewYearWidget() {
  useEffect(() => {
    const src = "/newyear-widget.js";
    if (document.querySelector(`script[data-ny-widget][src="${src}"]`)) return;

    const script = document.createElement("script");
    script.src = src;
    script.defer = true;
    script.setAttribute("data-ny-widget", "");
    script.setAttribute("data-position", "bottom-right");
    document.body.appendChild(script);

    return () => {
      window.NYWidget?.destroy();
      script.remove();
    };
  }, []);

  return null;
}
```
## Как это устроено

1. IIFE читает `data-*` с тега `document.currentScript` (или первого `script[data-ny-widget]`).
2. Один раз добавляет стили в `#nyw-styles`, собирает DOM кнопки и панели.
3. Считает целевую дату как `1 января следующего года` в локальной зоне.
4. Снег рисуется на отдельном `canvas` с `pointer-events: none`; количество снежинок
   зависит от площади окна, DPR ограничен двойкой, при скрытой вкладке анимация
   останавливается, при изменении размера — пересчитывается.
5. Выбор снега хранится в `localStorage` (`nyw:snow`); при
   `prefers-reduced-motion: reduce` снег по умолчанию выключен.

## Кастомизация

- **Цвета:** CSS-переменные `--nyw-a`, `--nyw-b`, `--nyw-gold`, `--nyw-z` на `.nyw`
  (проще — через data-атрибуты выше).
- **Текст:** `data-label`. Заголовок панели — в функции `build()`.
- **Дата:** функция `newYearTarget()` в начале файла.
- **Плотность снега:** формула в `seed()` (`width * height / 17000`), лимиты 30–180.
- **Форма снежинки:** `flakeIcon` для кнопки и `makeSpriteFlake()` для canvas.

## Проверка после установки

- [ ] Кнопка видна в выбранном углу и показывает число дней.
- [ ] Снег идёт, снежинка выключает и включает его.
- [ ] После перезагрузки выбор снега сохранился.
- [ ] Клик по тексту открывает точный отсчёт, `Esc` закрывает.
- [ ] На телефоне кнопка не перекрывает меню и важные элементы.
- [ ] В консоли нет ошибок.

## Совместимость

Современные Chrome, Edge, Firefox, Safari и мобильные браузеры (ES5-синтаксис,
Canvas 2D, `matchMedia`). В приватном режиме или на `file://`, где `localStorage`
недоступен, виджет продолжает работать — просто не запоминает выбор.

## Лицензия

MIT: используйте и изменяйте свободно.
