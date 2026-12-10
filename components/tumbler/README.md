# Тумблер

## Паспорт

Переключатель из 2–4 вариантов на общей подложке: подписи, иконки, счётчик, контрастная подложка.

Раздел — Стандартные. ID `tumbler`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Группа взаимоисключающих пунктов |
| Атомы | Текст, иконка, счётчик, выделяющая подложка |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Два–четыре варианта; горизонтальная и вертикальная компоновки, несколько размеров.

- inlineHeight — xs · 16, s · 20, default · 24, l · 28, xl · 32, 2xl · 36, 3xl · 40, 4xl · 44, 5xl · 48

## Состояния и переходы

Группа radio использует общий name. Для кнопочной разметки выбор отмечает вызывающий прототип.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| Подложка в тон .tumbler | Подписи · Иконки · Счётчик | покой · readOnly |
| contrastBackground .tumbler--contrast | Подписи · Иконки · Счётчик | покой · readOnly |

Обозначения состояний в CSS этой реализации: `:focus-visible`, `:hover`, `.is-hover`, `.is-selected`, `[aria-checked="true"]`, `:checked`, `.is-readonly`.

Наборы образцов на странице: Подложка в тон .tumbler · contrastBackground .tumbler--contrast.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tumbler/tumbler.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--inline_height-inline_height_default`, `--offset-offset_m`, `--font-font-size-font-size_m`, `--blur-shadow-blur_d`, `--color-shadow-color_d`, `--blur-shadow-blur_b`, `--color-shadow-color_b`, `--text-label_contrast_text-color`, `--text-text-color`, `--background-contrast-pale_color`, `--background-background-color`, `--components-button-border-radius_button`, `--font-font-family-default`, `--font-font-weight-regular`, `--icon-icon_size-icon-size_s`, `--icon-font-family-s_icon_font-family`, `--offset-offset_s`, `--offset-offset_2xs`, `--text-primary_text-color`, `--inline_height-inline_height_xs`, `--offset-offset_xs`, `--font-font-size-font-size_xs`, `--inline_height-inline_height_s`, `--offset-offset_st`, `--font-font-size-font-size_s`, `--inline_height-inline_height_m`, `--inline_height-inline_height_l`, `--font-font-size-font-size_l`, `--inline_height-inline_height_xl`, `--offset-offset_l`, `--font-font-size-font-size_xl`, `--inline_height-inline_height_2xl`, `--font-font-size-font-size_2xl`, `--inline_height-inline_height_3xl`, `--offset-offset_xl`, `--font-font-size-font-size_3xl`, `--inline_height-inline_height_4xl`, `--font-font-size-font-size_4xl`, `--inline_height-inline_height_5xl`, `--offset-offset_2xl`, `--font-font-size-font-size_5xl`, `--background-hover_background-color`, `--extra-item_selected_color`, `--extra-item_selected_text-color`, `--offset-offset_3xs`, `--border-pale_border-color`, `--text-readonly_text-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#tumbler) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tumbler/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tumbler/README.md#L1-L12) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tumbler/README.md#L13-L22) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tumbler/README.md#L23-L58) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tumbler/README.md#L59-L97) |
| Ограничения источника | [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tumbler/README.md#L98-L105) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tumbler/README.md#L106-L114) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tumbler/README.md#L115-L119) |

## Чего не хватает

Нет анимации подложки, allowEmptySelection и части опций оформления и ширины.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
