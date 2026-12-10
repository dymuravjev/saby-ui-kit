# PropertyGrid

## Паспорт

Редакторы свойств: размер, фон, тень, скругления, границы, отступы.

Раздел — Свойства виджета. ID `pg-editors`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Строка редактора, меню единиц, окно цвета |
| Атомы | Значение, единица, образец цвета, переключатель грани |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Размер, тень, отступы, скругления, фон и границы.

## Состояния и переходы

Редакторы возвращают значения. Применение к целевому макету выполняет вызывающий прототип.

Обозначения состояний в CSS этой реализации: `:disabled`, `:focus-within`, `:hover`, `.is-hover`, `.is-active`, `:focus`, `.is-none`, `[aria-checked="true"]`, `.is-idle`, `.is-off`.

Примечания к демонстрации:

- Редакторы из прототипа STV на pg-editors.js. Правки сразу видны на образце справа.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/pg-editors/pg-editors.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--font-font-family-default`, `--font-font-size-font-size_m`, `--font-font-weight-regular`, `--text-text-color`, `--icon-icon_size-icon-size_m`, `--icon-font-family-m_icon_font-family`, `--icon-icon_size-icon-size_s`, `--icon-font-family-s_icon_font-family`, `--offset-offset_s`, `--inline_height-inline_height_m`, `--text-label_text-color`, `--offset-offset_2xs`, `--offset-offset_3xs`, `--offset-offset_xs`, `--border-unaccented_border-color`, `--icon-label_icon-color`, `--text-link_text-color`, `--border-radius-border-radius_2xs`, `--icon-secondary_icon-color`, `--background-hover_background-color`, `--background-same-info_same_background-color`, `--icon-info_icon-color`, `--background-same-info_hover_same_background-color`, `--border-radius-border-radius_s`, `--background-contrast-pale_color`, `--border-radius-border-radius_3xs`, `--background-same-info_active_same_background-color`, `--border-info_border-color`, `--icon-unaccented_icon-color`, `--background-background-color`, `--offset-offset_m`, `--border-radius-border-radius_m`, `--inline_height-inline_height_l`, `--blur-shadow-blur_a2`, `--color-shadow-color_a`, `--blur-shadow-blur_a`, `--border-radius-border-radius_l`, `--background-contrast_background-color`, `--offset-offset_l`, `--font-font-size-font-size_2xl`, `--background-contrast-success_color`, `--blur-shadow-blur_d`, `--color-shadow-color_d`, `--icon-contrast_icon-color`, `--background-contrast-success_hover_color`, `--font-font-size-font-size_l`, `--text-label_contrast_text-color`, `--border-border-color`, `--text-secondary_text-color`, `--font-font-size-font-size_xl`, `--font-font-weight-bold`, `--background-contrast-secondary_color`, `--background-contrast-unaccented_contrast_background-color`, `--border-unaccented_hover_border-color`, `--components-input-placeholder-color_inputtext`, `--text-label_hover_text-color`, `--icon-icon_size-icon-size_2xs`, `--extra-marker_color`, `--background-opacity-translucent_background-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#pg-editors) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/pg-editors/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/pg-editors/README.md#L1-L8) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/pg-editors/README.md#L9-L19) |
| HTML и подключение | [Разметка и запуск](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/pg-editors/README.md#L20-L41) |
| Варианты и состояния | [Редакторы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/pg-editors/README.md#L42-L59) |
| Логика и компоновка | [Окно цвета отдельно](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/pg-editors/README.md#L60-L70) |
| Логика и компоновка | [Применение к макету](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/pg-editors/README.md#L71-L82) |
| Логика и компоновка | [Окна и масштаб](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/pg-editors/README.md#L83-L88) |
| Ограничения источника | [Что не вошло](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/pg-editors/README.md#L89-L93) |

## Чего не хватает

Несколько значений тени и фона не перенесены. Картинка, градиент, текстура и пипетка представлены частично.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
