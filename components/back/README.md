# Кнопка «Назад»

## Паспорт

Возврат к предыдущему экрану и одновременно его название: стрелка или стрелка в круге.

Раздел — Стандартные. ID `back`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Группа возврата и заголовка |
| Атомы | Стрелка, круглая подложка, текст |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Стрелка и стрелка в круге; подпись, палитра и размер.

- fontSize — m · 14, l · 15, xl · 16, 2xl · 17, 3xl · 18, 4xl · 20, 5xl · 24

## Состояния и переходы

Возврат задаёт экран, который использует команду. Источник задаёт вид стрелки и заголовка.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| Стрелка .back | primary · default · secondary · link · стрелка link · label · стрелка label | покой · hover · press · readOnly |
| Стрелка в круге .back--functional-button | pale · default | покой · hover · press · readOnly |

Обозначения состояний в CSS этой реализации: `:hover`, `.is-hover`, `:active`, `.is-active`, `:disabled`, `.is-readonly`.

Наборы образцов на странице: Стрелка .back · Стрелка в круге .back--functional-button.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/back/back.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--font-font-size-font-size_3xl`, `--inline_height-inline_height_m`, `--offset-offset_xs`, `--text-primary_text-color`, `--text-primary_hover_text-color`, `--icon-secondary_icon-color`, `--icon-secondary_hover_icon-color`, `--background-contrast-pale_color`, `--background-contrast-pale_hover_color`, `--background-contrast-pale_active_color`, `--font-font-family-default`, `--font-font-weight-bold`, `--size_image-size_xs_image`, `--offset-offset_2xs`, `--font-font-weight-regular`, `--font-font-size-font-size_m`, `--inline_height-inline_height_xs`, `--font-font-size-font-size_l`, `--font-font-size-font-size_xl`, `--font-font-size-font-size_2xl`, `--font-font-size-font-size_4xl`, `--inline_height-inline_height_l`, `--font-font-size-font-size_5xl`, `--inline_height-inline_height_xl`, `--components-heading-default_text-color_heading`, `--components-heading-default_hover_text-color_heading`, `--text-secondary_text-color`, `--text-secondary_hover_text-color`, `--text-link_text-color`, `--text-link_hover_text-color`, `--text-label_text-color`, `--text-label_hover_text-color`, `--icon-icon-color`, `--icon-hover_icon-color`, `--icon-primary_icon-color`, `--icon-primary_hover_icon-color`, `--icon-link_icon-color`, `--icon-link_hover_icon-color`, `--icon-label_icon-color`, `--icon-label_hover_icon-color`, `--offset-offset_3xs`, `--components-button-default_contrast_background-color_button`, `--background-active_background-color`, `--blur-shadow-blur_d`, `--color-shadow-color_d`, `--blur-shadow-blur_b`, `--color-shadow-color_b`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#back) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/back/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/back/README.md#L1-L12) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/back/README.md#L13-L21) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/back/README.md#L22-L33) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/back/README.md#L34-L68) |
| Ограничения источника | [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/back/README.md#L69-L77) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/back/README.md#L78-L86) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/back/README.md#L87-L90) |

## Чего не хватает

Не перенесены fade, вставка перед подписью и часть размеров и палитр.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
