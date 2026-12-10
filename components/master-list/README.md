# Мастер-список

## Паспорт

«Список» и «Навигация», счётчики, дерево до 3 уровней, заголовок группы.

Раздел — Стандартные. ID `master-list`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Строка, заголовок группы, узел дерева |
| Атомы | Подпись, иконка, стрелка, счётчик, переключатель |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Список и навигация; плоские строки, группы и дерево до трёх уровней отступа.

- iconPosition — left, right, none
- arrowType — stroke, fill

## Состояния и переходы

Раскрытие управляет видимостью дочерних строк; выбранная строка сохраняет вид при наведении.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| Список .ml 25581:1272 | none · counter · counter with click · counter with two click · arrow | default · hover · selected · selected · hover |
| Навигация .ml--nav 34211:1076 | none · counter · switch | default · hover · selected · selected · hover |

Обозначения состояний в CSS этой реализации: `:hover`, `.is-hover`, `.is-selected`, `[aria-current]`, `[aria-current="false"]`, `[aria-expanded="true"]`, `[aria-checked="true"]`.

Наборы образцов на странице: Список .ml 25581:1272 · Навигация .ml--nav 34211:1076 · MasterDetail: группа и дерево .ml__group + .ml--nav 7577:23863 · Заголовок группы .ml__group 14187:114
            layout
              leftrightcenterno line
            
            expanderAlign
              leftright
            
            style
              labelblack.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/master-list/master-list.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--components-grid-cell_min-height_grid`, `--components-list-master-master_item_padding-top_list`, `--offset-offset_s`, `--components-list-master-master_item_padding-bottom_list`, `--offset-offset_l`, `--border-radius-border-radius_xs`, `--font-font-family-default`, `--font-font-size-font-size_l`, `--font-font-weight-regular`, `--text-text-color`, `--components-list-master_item_hover_background-color_list`, `--components-list-master_item_selected_background-color_list`, `--font-font-weight-bold`, `--icon-icon_size-icon-size_m`, `--offset-offset_3xs`, `--border-radius-border-radius_2xs`, `--extra-marker_color`, `--font-line-height-line-height_m`, `--icon-font-family-s_icon_font-family`, `--icon-icon_size-icon-size_s`, `--icon-label_icon-color`, `--icon-font-family-2xs_icon_font-family`, `--icon-icon_size-icon-size_2xs`, `--icon-label_hover_icon-color`, `--offset-offset_2xs`, `--offset-offset_xs`, `--offset-offset_m`, `--font-font-size-font-size_m`, `--text-primary_text-color`, `--text-label_text-color`, `--text-primary_hover_text-color`, `--text-label_hover_text-color`, `--background-background-color`, `--border-unaccented_border-color`, `--extra-separator_color`, `--inline_height-inline_height_s`, `--components-list-grouping_expander_hover_text-color_list`, `--icon-icon-color`, `--icon-hover_icon-color`, `--components-grid-item_padding-top_s_grid`, `--components-grid-item_padding-bottom_s_grid`, `--components-list-master_item_background-color_list`, `--icon-secondary_icon-color`, `--components-toggle-switcher-height_horizontal_switcher`, `--components-toggle-switcher-marker_size_switcher`, `--components-toggle-switcher-width_switcher`, `--components-toggle-switcher-border-radius_switcher`, `--background-contrast-unaccented_contrast_background-color`, `--background-contrast-unaccented_hover_contrast_background-color`, `--background-contrast-primary_color`, `--background-contrast-primary_hover_color`, `--components-toggle-marker_contrast-color_switcher`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#master-list) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/master-list/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/master-list/README.md#L1-L8) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/master-list/README.md#L9-L18) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/master-list/README.md#L19-L51) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/master-list/README.md#L52-L84) |
| Логика и компоновка | [Дерево](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/master-list/README.md#L85-L90) |
| Ограничения источника | [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/master-list/README.md#L91-L103) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/master-list/README.md#L104-L113) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/master-list/README.md#L114-L119) |

## Чего не хватает

Нет эталонов фокуса и disabled. Следует подтвердить свёрнутый заголовок группы и ограничения встроенного переключателя.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
