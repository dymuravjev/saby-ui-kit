# Правый сайдбар

## Паспорт

Тулбар с пунктами, панели «Магазин», «Данные» и «Слои»; вписан, по ховеру или закреплён.

Раздел — Компоненты конструктора. ID `right-sidebar`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Полоса инструментов, шапка панели, строки вкладок |
| Атомы | Иконка, подпись, индикатор активности, стрелка |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Вписанный, всплывающий и закреплённый режимы; магазин, данные и слои.

## Состояния и переходы

Состояния наведения и активности инструментов сочетаются. Выбор изменяет открытую панель.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| Пункт тулбара .rsb__item 1517:58645 | Раздел · Магазин · МагазинRound | Default · Hover · Active · Hover + Active |

Обозначения состояний в CSS этой реализации: `.is-open`, `.is-active`, `[aria-selected="true"]`, `:hover`, `.is-hover`, `:focus-visible`, `[aria-expanded="true"]`.

Примечания к демонстрации:

- Рабочий сайдбар на right-sidebar.js: пункт тулбара открывает панель, повторный клик сворачивает. Кнопка разворота под пунктами — появляется при наведении на тулбар — переводит сайдбар в режим «По ховеру» (.rsb--hover) и обратно: панель висит поверх страницы слева от тулбара, наведение на пункт открывает её, клик закрепляет (.rsb--pinned), повторный клик открепляет и закрывает. Стрелки строк сворачивают дерево. Панель «Магазин» — компонент shop в панели-слоте .rsb__panel--bare.

Наборы образцов на странице: Вписан, По ховеру и Закреплен .rsb, .rsb--hover, .rsb--pinned 5:28859, 5:28883 · Основные возможности · Пункт тулбара .rsb__item 1517:58645.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/right-sidebar.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--font-font-family-default`, `--font-font-size-font-size_m`, `--font-font-weight-regular`, `--text-text-color`, `--offset-offset_s`, `--border-radius-border-radius_s`, `--background-background-color`, `--blur-shadow-blur_a`, `--color-shadow-color_a`, `--blur-shadow-blur_a2`, `--offset-offset_xs`, `--offset-none`, `--offset-offset_2xs`, `--offset-offset_3xs`, `--offset-offset_m`, `--offset-offset_st`, `--icon-icon_size-icon-size_m`, `--icon-font-family-m_icon_font-family`, `--icon-icon-color`, `--extra-marker_color`, `--icon-primary_hover_icon-color`, `--inline_height-inline_height_xl`, `--components-button-border-radius_button`, `--background-contrast-primary_color`, `--icon-contrast_icon-color`, `--background-contrast-primary_hover_color`, `--background-contrast-pale_hover_color`, `--icon-secondary_icon-color`, `--offset-offset_l`, `--background-same-info_active_same_background-color`, `--background-same-info_same_background-color`, `--icon-info_icon-color`, `--font-font-size-font-size_xl`, `--font-font-weight-bold`, `--background-same-info_hover_same_background-color`, `--inline_height-inline_height_m`, `--border-pale_border-color`, `--border-radius-border-radius_m`, `--font-line-height-line-height_m`, `--components-input-placeholder-color_inputtext`, `--icon-font-family-2xs_icon_font-family`, `--icon-icon_size-icon-size_2xs`, `--icon-label_icon-color`, `--components-list-item_padding-top_s_list`, `--components-list-item_padding-bottom_s_list`, `--border-radius-border-radius_xs`, `--background-unaccented_hover_background-color`, `--font-font-size-font-size_xs`, `--text-label_text-color`, `--border-radius-border-radius_2xs`, `--font-font-size-font-size_l`, `--components-list-master_item_hover_background-color_list`, `--components-list-master_item_selected_background-color_list`, `--inline_height-inline_height_xs`, `--icon-icon_size-icon-size_s`, `--icon-font-family-s_icon_font-family`, `--icon-danger_icon-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#right-sidebar) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L1-L12) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L13-L24) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L25-L75) |
| Варианты и состояния | [Состояние сайдбара](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L76-L88) |
| Логика и компоновка | [Пункт тулбара](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L89-L103) |
| Логика и компоновка | [Кнопка разворота панели](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L104-L138) |
| Логика и компоновка | [Шапка панели](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L139-L161) |
| Варианты и состояния | [Строки вкладок](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L162-L209) |
| Логика и компоновка | [Поведение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L210-L237) |
| Ограничения источника | [Что не входит](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L238-L246) |
| Ограничения источника | [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L247-L256) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L257-L270) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L271-L274) |

## Чего не хватает

Перечень типов и состояний строк неполон; отдельно сверить Disable, Edit и редкие типы записей.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
