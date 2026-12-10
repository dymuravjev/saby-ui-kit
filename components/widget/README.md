# Виджет

## Паспорт

Рамка при наведении и выделении, кружки-плюсы на сторонах, слот для тулбара, пустое состояние.

Раздел — Компоненты конструктора. ID `widget`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Рамка, слот тулбара, команды пустой ячейки |
| Атомы | Маркер добавления, граница, глиф команды |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Виджет, родитель второго уровня, пустая ячейка; варианты оформления.

- Оформление — info, success

## Состояния и переходы

При наведении и выделении изменяются граница, кружки добавления и доступность тулбара.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| Виджет .wg 131:17349 | Виджет · Родитель | покой · hover · active · hover + active |

Обозначения состояний в CSS этой реализации: `:hover`, `.is-hover`, `.is-active`, `:focus-visible`, `:active`.

Наборы образцов на странице: Виджет .wg 131:17349 · Пустая ячейка .wg__empty 402:9447 · Plus .wg__plus 399:49380.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/widget/widget.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--border-info_border-color`, `--border-info_hover_border-color`, `--border-radius-border-radius_3xs`, `--border-success_border-color`, `--border-success_hover_border-color`, `--offset-none`, `--background-background-color`, `--border-radius-border-radius_2xl`, `--icon-font-family-2xs_icon_font-family`, `--icon-icon_size-icon-size_2xs`, `--icon-contrast_icon-color`, `--offset-offset_s`, `--offset-offset_2xl`, `--border-radius-border-radius_m`, `--background-opacity-translucent_background-color_light`, `--offset-offset_m`, `--icon-label_icon-color`, `--icon-label_hover_icon-color`, `--offset-offset_2xs`, `--text-label_text-color`, `--font-font-family-default`, `--font-font-size-font-size_s`, `--font-font-weight-regular`, `--icon-icon_size-icon-size_m`, `--icon-font-family-m_icon_font-family`, `--icon-primary_icon-color`, `--icon-primary_hover_icon-color`, `--offset-offset_xs`, `--border-radius-border-radius_s`, `--background-primary_hover_background-color`, `--background-primary_active_background-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#widget) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/widget/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/widget/README.md#L1-L9) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/widget/README.md#L10-L20) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/widget/README.md#L21-L44) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/widget/README.md#L45-L80) |
| Логика и компоновка | [Оформление success](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/widget/README.md#L81-L97) |
| Варианты и состояния | [Пустое состояние](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/widget/README.md#L98-L126) |
| Ограничения источника | [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/widget/README.md#L127-L148) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/widget/README.md#L149-L159) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/widget/README.md#L160-L163) |

## Чего не хватает

Оформление success и часть поведения уровня 2 получены по аналогии. Нужны подтверждённые эталоны сочетаний.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
