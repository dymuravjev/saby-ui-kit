# Окно редактора свойств

## Паспорт

Шапка с названием, облачка, строки «метка + редактор», выбор цвета, окно тени.

Раздел — Свойства виджета. ID `property-editor`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Шапка окна, строки свойств и подэкран |
| Атомы | Метка, редактор, стрелка, образец, команда |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Основной экран, развёрнутые блоки и вложенный экран свойства.

## Состояния и переходы

Переход в подэкран и возврат меняют содержание окна; значения и события зависят от вида редактора.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| Шапка окна .pe__head 4608:7879 | Изменяется · Имя по умолчанию · Изменяется · Измененное имя · Изменяется · Провал · Не меняется · Имя по умолчанию · Не меняется · Провал | Edit=off, Empty=off · Edit=on, Empty=on · Edit=on, Empty=off |
| _Name .pe__name 4608:8089 | Empty=off · Empty=on | покой · hover |

Обозначения состояний в CSS этой реализации: `:hover`, `.is-hover`, `.is-empty`, `:focus-within`, `.is-open`, `:disabled`, `.is-disabled`, `:active`, `.is-active`, `.is-readonly`, `.is-selected`, `:focus`, `.is-idle`.

Примечания к демонстрации:

- Рабочее окно на property-editor.js: чипсы, крестики, название, сброс, провал по стрелке у размера в подэкран «Размер». Размер, скругления, границы, тень и фон — редакторы PropertyGrid (pg-editors.js).

Наборы образцов на странице: Окно редактора свойств .pe 4625:846 · Шапка окна .pe__head 4608:7879 · _Name .pe__name 4608:8089 · Сброс .pe__mark 4608:7990.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/property-editor/property-editor.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--border-radius-border-radius_s`, `--background-contrast_background-color`, `--color-shadow-color_a`, `--text-text-color`, `--font-font-family-default`, `--font-font-size-font-size_m`, `--font-font-weight-regular`, `--offset-offset_3xs`, `--offset-offset_s`, `--inline_height-inline_height_m`, `--offset-offset_2xs`, `--icon-label_icon-color`, `--icon-font-family-m_icon_font-family`, `--icon-icon_size-icon-size_m`, `--inline_height-inline_height_l`, `--components-button-border-radius_button`, `--components-button-default_contrast_background-color_button`, `--blur-shadow-blur_d`, `--color-shadow-color_d`, `--icon-primary_icon-color`, `--icon-font-family-s_icon_font-family`, `--icon-icon_size-icon-size_s`, `--font-font-size-font-size_xl`, `--font-font-weight-bold`, `--border-unaccented_border-color`, `--text-hover_text-color`, `--border-unaccented_hover_border-color`, `--components-input-placeholder-color_inputtext`, `--icon-warning_icon-color`, `--offset-offset_xl`, `--offset-offset_m`, `--border-radius-border-radius_xs`, `--background-background-color`, `--components-infobox-shadow-blur_infobox2`, `--components-infobox-shadow-color_infobox`, `--components-infobox-shadow-blur_infobox1`, `--font-font-size-font-size_l`, `--icon-secondary_icon-color`, `--offset-offset_st`, `--icon-label_hover_icon-color`, `--icon-unaccented_icon-color`, `--icon-link_hover_icon-color`, `--background-contrast-success_color`, `--icon-contrast_icon-color`, `--background-contrast-success_hover_color`, `--background-contrast-success_active_color`, `--text-label_text-color`, `--offset-offset_xs`, `--background-contrast-pale_color`, `--text-readonly_text-color`, `--text-link_text-color`, `--background-contrast-pale_hover_color`, `--background-contrast-pale_active_color`, `--border-radius-border-radius_2xs`, `--background-hover_background-color`, `--background-info_hover_background-color`, `--icon-info_icon-color`, `--background-info_active_background-color`, `--icon-unaccented_hover_icon-color`, `--border-radius-border-radius_m`, `--border-radius-border-radius_l`, `--border-border-color`, `--extra-marker_color`, `--offset-offset_l`, `--font-font-size-font-size_xs`, `--blur-shadow-blur_a2`, `--blur-shadow-blur_a`, `--background-same-info_active_same_background-color`, `--border-info_border-color`, `--border-radius-border-radius_3xs`, `--font-font-size-font-size_3xl`, `--offset-offset_2xl`, `--text-secondary_text-color`, `--background-contrast-secondary_color`, `--background-contrast-unaccented_contrast_background-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#property-editor) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/property-editor/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/property-editor/README.md#L1-L9) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/property-editor/README.md#L10-L34) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/property-editor/README.md#L35-L63) |
| Логика и компоновка | [Шапка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/property-editor/README.md#L64-L83) |
| Логика и компоновка | [Блоки](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/property-editor/README.md#L84-L113) |
| Логика и компоновка | [Провал в подэкран](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/property-editor/README.md#L114-L161) |
| Логика и компоновка | [Поведение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/property-editor/README.md#L162-L205) |
| Ограничения источника | [Что не вошло](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/property-editor/README.md#L206-L210) |

## Чего не хватает

Уточнить несколько значений в тени и фоне, прозрачность и функциональность недоступных инструментов выбора цвета.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
