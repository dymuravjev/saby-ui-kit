# Вкладки

## Паспорт

Переключение разделов карточки или панели: маркер снизу, иконки и счётчики, главная вкладка.

Раздел — Стандартные. ID `tabs`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Полоса вкладок и элемент вкладки |
| Атомы | Подпись, маркер, иконка, счётчик |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Primary, secondary и unaccented; выравнивание, главная вкладка, общая линия.

- selectedStyle — primary, default
- inlineHeight — s · 32, 4xl · 43

## Состояния и переходы

Состояние выбранной вкладки определяет маркер; смену содержимого реализует интеграция.

Обозначения состояний в CSS этой реализации: `:focus-visible`, `:hover`, `.is-hover`, `.is-selected`, `[aria-selected="true"]`, `:checked`.

Наборы образцов на странице: Вкладки слева .tabs · Иконки и счётчики .tabs__counter, .tabs__icon · Главная вкладка слева, остальные справа .tabs__item--main, .tabs__space · Разделы карточки: справа, без линии .tabs--no-border.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tabs/tabs.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--inline_height-inline_height_xl`, `--text-primary_text-color`, `--font-font-weight-bold`, `--extra-marker_color`, `--font-font-family-default`, `--font-font-size-font-size_l`, `--font-font-weight-regular`, `--extra-separator_color`, `--offset-offset_m`, `--text-secondary_text-color`, `--components-tabs-marker_thickness_tabs`, `--border-radius-border-radius_2xs`, `--icon-icon_size-icon-size_s`, `--icon-font-family-s_icon_font-family`, `--icon-secondary_icon-color`, `--offset-offset_xs`, `--icon-unaccented_icon-color`, `--text-unaccented_text-color`, `--offset-offset_3xs`, `--font-font-size-font-size_4xl`, `--text-text-color`, `--extra-item_selected_color`, `--extra-marker_hover_color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#tabs) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tabs/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tabs/README.md#L1-L11) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tabs/README.md#L12-L21) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tabs/README.md#L22-L69) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tabs/README.md#L70-L100) |
| Ограничения источника | [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tabs/README.md#L101-L110) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tabs/README.md#L111-L122) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tabs/README.md#L123-L126) |

## Чего не хватает

Не перенесены вертикальная компоновка, переполнение в «Ещё» и анимация перемещения маркера.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
