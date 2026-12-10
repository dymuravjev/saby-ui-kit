# Поля ввода

## Паспорт

Однострочное, многострочное, дата и время; метка слева, сверху или прыгающая.

Раздел — Стандартные. ID `input`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Редактор значения с меткой и дополнениями |
| Атомы | Метка, значение, плейсхолдер, иконка, счётчик |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Однострочное и многострочное поля, дата и время; метка слева, сверху или плавающая.

- Поле — Однострочное, Многострочное, Дата, Время
- inlineHeight — m · 24, l · 28, xl · 32
- Метка — left, top, top · jumping, без подписи

## Состояния и переходы

Пустое и заполненное значение, обязательность и фокус влияют на вид в зависимости от вида поля.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| contrastBackground=false .input 15786:3347 | покой · oldRequired · required · iconVisible · counterVisible | пусто · focus · пусто · значение · focus · значение |
| contrastBackground=true .input--contrast 15786:3347 | покой · required | пусто · focus · пусто · значение · focus · значение |

Обозначения состояний в CSS этой реализации: `:focus-within`, `.is-focus`, `:hover`, `.is-hover`.

Наборы образцов на странице: contrastBackground=false .input 15786:3347 · contrastBackground=true .input--contrast 15786:3347.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/input/input.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--inline_height-inline_height_m`, `--border-unaccented_border-color`, `--offset-offset_s`, `--font-font-family-default`, `--font-font-size-font-size_m`, `--font-font-weight-regular`, `--text-text-color`, `--text-label_text-color`, `--text-danger_text-color`, `--offset-offset_2xs`, `--offset-offset_3xs`, `--components-input-placeholder-color_inputtext`, `--icon-icon_size-icon-size_s`, `--icon-font-family-s_icon_font-family`, `--icon-unaccented_icon-color`, `--font-font-size-font-size_xs`, `--text-unaccented_text-color`, `--inline_height-inline_height_l`, `--inline_height-inline_height_xl`, `--background-background-color`, `--components-input-padding-horizontal_inputtext`, `--border-unaccented_hover_border-color`, `--border-danger_border-color`, `--components-input-padding-vertical_inputarea`, `--extra-separator_color`, `--components-input-dash_length_daterangeinput`, `--icon-label_icon-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#input) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/input/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/input/README.md#L1-L7) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/input/README.md#L8-L17) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/input/README.md#L18-L59) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/input/README.md#L60-L83) |
| Ограничения источника | [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/input/README.md#L84-L94) |

## Чего не хватает

Поведение плавающей метки частично предположено. Для многострочного поля нет отдельного эталона фокуса.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
