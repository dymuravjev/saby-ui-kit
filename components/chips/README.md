# Чипсы

## Паспорт

Контрастные и обычные, круглые, с иконкой и счётчиком, размеры m, l, xl и 5xl.

Раздел — Стандартные. ID `chips`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Чипс с подписью и дополнительными элементами |
| Атомы | Текст, иконка, счётчик и маркер добавления |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Контрастные, обычные, ghost, круглые и «Добавление данных».

- inlineHeight — m · 24, l · 28, xl · 32, 5xl · 48
- iconPosition — right, left, only

## Состояния и переходы

Выбор, наведение и readOnly зависят от вида. У выбранного контрастного чипса палитра влияет на выделение.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| Контрастные .chips--contrast 20059:4296 | default · primary · secondary | покой · hover · selected · readonly · readonly · selected |
| Неконтрастные .chips 20059:4296 | filled · default · ghost · default · filled · contrast | покой · hover · selected |
| Круглые контрастные .chips--round.chips--contrast 20059:4457 | default · primary · secondary | покой · hover · selected |
| Круглые неконтрастные .chips--round 20059:4457 | filled · default · ghost · default · filled · contrast | покой · hover · selected |
| Добавление данных .chips--add 18813:5910 | default · contrast · filter | покой · hover · покой · hover |
| Опциональные свойства .chips--optional 4608:8103 | с иконкой · без иконки · iconButton | покой · hover |

Обозначения состояний в CSS этой реализации: `.is-selected`, `[aria-pressed="true"]`, `.is-readonly`, `:disabled`, `:hover`, `.is-hover`.

Примечания к демонстрации:

- Используется в окне редактора свойств

Наборы образцов на странице: Контрастные .chips--contrast 20059:4296 · Неконтрастные .chips 20059:4296 · Круглые контрастные .chips--round.chips--contrast 20059:4457 · Круглые неконтрастные .chips--round 20059:4457 · Добавление данных .chips--add 18813:5910 · Опциональные свойства .chips--optional 4608:8103.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/chips/chips.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--inline_height-inline_height_l`, `--offset-offset_m`, `--offset-offset_2xs`, `--font-font-size-font-size_l`, `--icon-icon_size-icon-size_xs`, `--icon-font-family-xs_icon_font-family`, `--blur-shadow-blur_d`, `--color-shadow-color_d`, `--blur-shadow-blur_b`, `--color-shadow-color_b`, `--background-contrast-pale_color`, `--border-hover_border-color`, `--text-text-color`, `--icon-label_icon-color`, `--text-primary_text-color`, `--components-button-border-radius_button`, `--font-font-family-default`, `--font-font-weight-regular`, `--inline_height-inline_height_m`, `--font-font-size-font-size_m`, `--inline_height-inline_height_xl`, `--offset-offset_l`, `--offset-offset_s`, `--font-font-size-font-size_xl`, `--icon-icon_size-icon-size_s`, `--icon-font-family-s_icon_font-family`, `--inline_height-inline_height_5xl`, `--offset-offset_2xl`, `--font-font-size-font-size_5xl`, `--icon-icon_size-icon-size_m`, `--icon-font-family-m_icon_font-family`, `--components-button-default_contrast_background-color_button`, `--border-unaccented_hover_border-color`, `--extra-item_selected_color`, `--extra-item_selected_text-color`, `--extra-item_selected_icon-color`, `--background-contrast-primary_color`, `--background-contrast-secondary_color`, `--background-background-color`, `--border-readonly_border-color`, `--text-readonly_text-color`, `--icon-readonly_icon-color`, `--background-readonly_background-color`, `--text-contrast_text-color`, `--icon-contrast_icon-color`, `--background-contrast-pale_hover_color`, `--text-label_contrast_text-color`, `--components-button-padding-horizontal_m_button`, `--icon-secondary_icon-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#chips) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/chips/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/chips/README.md#L1-L8) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/chips/README.md#L9-L18) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/chips/README.md#L19-L34) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/chips/README.md#L35-L58) |
| Логика и компоновка | [Добавление данных](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/chips/README.md#L59-L78) |
| Логика и компоновка | [Опциональные свойства](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/chips/README.md#L79-L100) |
| Ограничения источника | [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/chips/README.md#L101-L113) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/chips/README.md#L114-L122) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/chips/README.md#L123-L126) |

## Чего не хватает

Требуют решения различие исходного размера и область применения readOnly для неконтрастных видов.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
