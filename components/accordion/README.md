# Аккордеон и сайдбар

## Паспорт

Навигация по разделам продукта: шапка с логотипом, разделы с иконками, свёрнутый вид, пункт и его состояния.

Раздел — Стандартные. ID `accordion`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Панель разделов / группа пунктов |
| Атомы | Иконка, название, маркер выбора, стрелка и логотип |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Аккордеон и сайдбар; группы, подразделы и свёрнутая панель.

## Состояния и переходы

Выбор пункта и открытость группы фиксируются отдельно. При сворачивании панели меняется доступная ширина подписей.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| Пункт аккордеона .accordion__item | Развёрнутый · Свёрнутый | Default · Hover · Selected · Selected + Hover |

Обозначения состояний в CSS этой реализации: `.is-selected`, `[aria-current="page"]`, `:hover`, `.is-hover`, `.is-active`, `:focus-visible`, `:checked`.

Примечания к демонстрации:

- Состояния пункта: выбранный — .is-selected или aria-current="page", наведение — .is-hover и :hover.

Наборы образцов на странице: Сайдбар продукта .sidebar · Свёрнутый .sidebar--compact · Пункт аккордеона .accordion__item.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/accordion/accordion.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--extra-brand_color`, `--offset-offset_2xs`, `--font-font-family-default`, `--font-font-weight-regular`, `--inline_height-inline_height_3xl`, `--offset-offset_s`, `--border-radius-border-radius_s`, `--border-radius-border-radius_2xs`, `--icon-icon_size-icon-size_st`, `--font-font-size-font-size_xl`, `--inline_height-inline_height_5xl`, `--offset-offset_3xs`, `--icon-icon_size-icon-size_m`, `--font-font-size-font-size_3xs`, `--offset-offset_xs`, `--offset-offset_m`, `--inline_height-inline_height_xl`, `--components-button-border-radius_button`, `--icon-font-family-m_icon_font-family`, `--font-font-size-font-size_4xl`, `--text-text-color`, `--font-font-weight-bold`, `--offset-offset_l`, `--icon-label_icon-color`, `--icon-icon_size-icon-size_s`, `--text-label_text-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#accordion) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/accordion/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/accordion/README.md#L1-L10) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/accordion/README.md#L11-L21) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/accordion/README.md#L22-L87) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/accordion/README.md#L88-L113) |
| Токены и шрифты | [Иконки](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/accordion/README.md#L114-L280) |
| Токены и шрифты | [Цвета](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/accordion/README.md#L281-L300) |
| Ограничения источника | [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/accordion/README.md#L301-L313) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/accordion/README.md#L314-L325) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/accordion/README.md#L326-L330) |

## Чего не хватает

Уточнить навигацию в подменю, действия счётчиков и правила быстрого создания. Источник перечисляет эти функции среди отличий от Saby.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
