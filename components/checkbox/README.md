# Чекбокс

## Паспорт

Outlined, filled и ghost, третье состояние, подпись слева или справа.

Раздел — Стандартные. ID `checkbox`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Маркер с подписью |
| Атомы | Рамка, галочка или квадрат третьего состояния, текст |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Outlined, filled, ghost; для outlined также resetValue. Подпись слева или справа.

- captionPosition — end, start

## Состояния и переходы

Нативный input меняет значение. Реальное третье состояние задаётся свойством indeterminate; статический класс используется в показе.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| outlined .checkbox--outlined | value false · value true · triState | покой · hover · readOnly |
| filled .checkbox--filled | value false · value true · triState | покой · hover |
| ghost .checkbox--ghost | value false · value true · triState | покой · hover |
| outlined + resetValue .checkbox--outlined.checkbox--reset | value false · value true · triState | покой · hover |

Обозначения состояний в CSS этой реализации: `:focus-visible`, `:checked`, `:indeterminate`, `.is-indeterminate`, `:hover`, `.is-hover`, `:disabled`, `.is-readonly`.

Наборы образцов на странице: outlined .checkbox--outlined · filled .checkbox--filled · ghost .checkbox--ghost · outlined + resetValue .checkbox--outlined.checkbox--reset.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/checkbox/checkbox.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--components-toggle-marker-box_background-color_checkbox`, `--border-unaccented_border-color`, `--border-unaccented_hover_border-color`, `--extra-marker_color`, `--text-text-color`, `--components-toggle-checkbox-height_checkbox`, `--font-font-family-default`, `--font-font-size-font-size_m`, `--font-font-weight-regular`, `--components-toggle-checkbox-marker-box_size_checkbox`, `--components-toggle-checkbox-padding-vertical_checkbox`, `--offset-offset_2xs`, `--offset-offset_3xs`, `--background-contrast-pale_color`, `--background-contrast-pale_hover_color`, `--background-contrast-primary_color`, `--background-contrast-primary_hover_color`, `--background-background-color`, `--background-same-primary_active_same_background-color`, `--background-same-primary_hover_same_background-color`, `--border-readonly_border-color`, `--text-readonly_text-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#checkbox) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/checkbox/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/checkbox/README.md#L1-L8) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/checkbox/README.md#L9-L17) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/checkbox/README.md#L18-L32) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/checkbox/README.md#L33-L68) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/checkbox/README.md#L69-L79) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/checkbox/README.md#L80-L84) |

## Чего не хватает

Уточнить продуктовый эталон клавиатурного фокуса и подтвердить ограничения readOnly по видам.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
