# Кнопка-стрелка

## Паспорт

Листание галереи и списка, раскрытие, переход дальше: круглая и вытянутая, пять размеров.

Раздел — Стандартные. ID `arrow-button`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Стрелочная команда |
| Атомы | Глиф стрелки, подложка |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Круглая и вытянутая форма, направления и размеры.

- inlineHeight — s · 20, m · 24, mt · 26, xl · 32, 5xl · 48
- direction — right, left, up, down

## Состояния и переходы

Сопоставить покой, наведение и недоступность для каждого вида. У вытянутой вертикальной стрелки меняются размеры самой рамки.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| Круглая .arrow-button | filled · pale · filled · default · ghost · link | покой · hover · press · readOnly |
| Вытянутая .arrow-button--stretched | stretched · stretched · pale · stretched · default · stretched-ghost | покой · hover · press · readOnly |

Обозначения состояний в CSS этой реализации: `:hover`, `.is-hover`, `:active`, `.is-active`, `:disabled`, `.is-readonly`.

Наборы образцов на странице: Круглая .arrow-button · Вытянутая .arrow-button--stretched.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/arrow-button/arrow-button.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--inline_height-inline_height_m`, `--icon-icon_size-icon-size_s`, `--font-font-size-font-size_m`, `--blur-shadow-blur_d`, `--color-shadow-color_d`, `--blur-shadow-blur_b`, `--color-shadow-color_b`, `--background-contrast-pale_color`, `--background-contrast-pale_active_color`, `--border-hover_border-color`, `--icon-label_icon-color`, `--components-button-border-radius_button`, `--inline_height-inline_height_s`, `--inline_height-inline_height_mt`, `--inline_height-inline_height_xl`, `--icon-icon_size-icon-size_m`, `--inline_height-inline_height_5xl`, `--icon-icon_size-icon-size_l`, `--inline_height-inline_height_l`, `--blur-shadow-blur_a`, `--color-shadow-color_a`, `--components-button-default_contrast_background-color_button`, `--background-active_background-color`, `--icon-icon-color`, `--background-contrast-pale_hover_color`, `--icon-label_hover_icon-color`, `--border-radius-border-radius_l`, `--components-button-translucent_background-color_button`, `--components-button-translucent_hover_background-color_button`, `--components-button-translucent_active_background-color_button`, `--icon-contrast_icon-color`, `--icon-readonly_icon-color`, `--components-button-readonly_border-color_button`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#arrow-button) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/arrow-button/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/arrow-button/README.md#L1-L10) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/arrow-button/README.md#L11-L19) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/arrow-button/README.md#L20-L28) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/arrow-button/README.md#L29-L71) |
| Ограничения источника | [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/arrow-button/README.md#L72-L80) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/arrow-button/README.md#L81-L91) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/arrow-button/README.md#L92-L95) |

## Чего не хватает

Для круглой полупрозрачной кнопки отсутствуют токены цвета стрелки; поведение readOnly зависит от вида.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
