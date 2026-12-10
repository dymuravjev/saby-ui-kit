# Левый сайдбар

## Паспорт

Панель «Страницы»: список страниц, переименование, меню «⋮», окно настройки; вписан или свёрнут в линии.

Раздел — Компоненты конструктора. ID `left-sidebar`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Шапка страниц, строка страницы, меню и окно настройки |
| Атомы | Название, маркер главной, глиф команды, поле имени |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Вписанная панель, показ по наведению, закрепление; режимы строки и настроек.

## Состояния и переходы

Открытие меню, переименование и выбор способа отображения меняют локальное состояние панели.

Обозначения состояний в CSS этой реализации: `.is-open`, `.is-switching`, `:hover`, `.is-hover`, `.is-active`, `[aria-selected="true"]`, `.is-menu`, `.is-edit`, `.is-off`, `[aria-expanded]`, `[aria-expanded="true"]`, `.is-selected`, `[aria-checked="true"]`.

Примечания к демонстрации:

- Рабочий сайдбар на left-sidebar.js: клик по строке открывает страницу, двойной клик — переименование, «⋮» — меню действий, «+» и «Настроить» — окно настройки. Кнопка справа в шапке сворачивает сайдбар в линии (.lsb--hover) — по одной на страницу, открытая длиннее. Наведение на линии открывает панель поверх страницы, кнопка в её шапке возвращает вписанный вид. «Закреплен» ставится из кода: pin().
- Сверху вниз: обычная, наведение, открытая, скрытая, с открытым меню, переименование (Edit=on).
- Макет — файл «Расширенный конструктор». Крестик меню встаёт на место «⋮». Второй пункт — наведение.
- Окно редактора свойств кита со строками страницы; оно же — окно новой страницы. Здесь — окно страницы «Меню», рабочее. Клик по значению «Доступ» или «Способ отображения» открывает меню выбора: текст выбранного пункта ложится на текст значения.

Наборы образцов на странице: Вписан и По ховеру .lsb, .lsb--hover, .lsb--pinned 5:28393, 5:28427 · Строки .lsb__page 5:28133 · Меню «⋮» .lsb__menu 17009:434390 · Окно настройки страницы .pe.lsb__settings, .lsb__pick 30037:38001.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/left-sidebar.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--font-font-family-default`, `--font-font-size-font-size_m`, `--font-font-weight-regular`, `--text-text-color`, `--offset-offset_s`, `--border-radius-border-radius_s`, `--background-background-color`, `--blur-shadow-blur_a`, `--color-shadow-color_a`, `--blur-shadow-blur_a2`, `--offset-offset_m`, `--offset-none`, `--inline_height-inline_height_m`, `--font-font-weight-bold`, `--offset-offset_2xs`, `--offset-offset_3xs`, `--components-list-master-master_item_min-height`, `--border-radius-border-radius_2xs`, `--components-list-master_item_hover_background-color_list`, `--inline_height-inline_height_xs`, `--extra-marker_color`, `--font-font-size-font-size_l`, `--text-unaccented_text-color`, `--offset-offset_xs`, `--border-unaccented_border-color`, `--icon-success_icon-color`, `--icon-icon_size-icon-size_m`, `--icon-font-family-m_icon_font-family`, `--icon-font-family-2xs_icon_font-family`, `--icon-icon_size-icon-size_2xs`, `--icon-label_icon-color`, `--offset-offset_l`, `--icon-unaccented_icon-color`, `--offset-offset_xl`, `--offset-offset_st`, `--components-popup-menu-header_min-height_sticky`, `--text-label_text-color`, `--components-popup-menu-item_border-radius`, `--components-dropdownpopup-item_hover_background-color_menu`, `--components-popup-menu-item_height_menu`, `--icon-secondary_icon-color`, `--icon-danger_icon-color`, `--font-font-size-font-size_xl`, `--border-border-color`, `--inline_height-inline_height_l`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#left-sidebar) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L1-L11) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L12-L29) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L30-L65) |
| Варианты и состояния | [Состояние сайдбара](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L66-L84) |
| Варианты и состояния | [Строки](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L85-L104) |
| Логика и компоновка | [Меню «⋮»](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L105-L129) |
| Логика и компоновка | [Окно настройки страницы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L130-L175) |
| Логика и компоновка | [Поведение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L176-L210) |
| Ограничения источника | [Что не входит](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L211-L216) |
| Ограничения источника | [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L217-L225) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L226-L237) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L238-L241) |

## Чего не хватает

Источник исключает перетаскивание страниц и окна настройки. Нужна проверка клавиатурного сценария меню.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
