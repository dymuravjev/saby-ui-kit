# Переключатель

## Паспорт

Включает и выключает настройку сразу: filled и outlined, размеры s, m и l, подпись слева или справа.

Раздел — Стандартные. ID `switch`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Дорожка с бегунком и подписью |
| Атомы | Бегунок, дорожка, текст |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Filled и outlined; размеры s, m, l, подпись с обеих сторон.

- size — s, m, l
- captionPosition — end, start

## Состояния и переходы

Включение и выключение применяются сразу. Недоступность и положение подписи учитываются отдельно.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| filled .switch | value false · value true | покой · hover · readOnly |
| outlined .switch--outlined | value false · value true | покой · hover · readOnly |

Обозначения состояний в CSS этой реализации: `:focus-visible`, `:checked`, `:hover`, `.is-hover`, `:disabled`, `.is-readonly`.

Наборы образцов на странице: filled .switch · outlined .switch--outlined.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/switch/switch.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--components-toggle-switcher-width_switcher`, `--components-toggle-switcher-height_horizontal_switcher`, `--components-toggle-switcher-marker_size_switcher`, `--background-contrast-unaccented_contrast_background-color`, `--background-contrast-unaccented_hover_contrast_background-color`, `--components-toggle-marker_contrast-color_switcher`, `--components-toggle-text-color_switcher`, `--components-toggle-switcher-caption_height_switcher`, `--font-font-family-default`, `--font-font-size-font-size_m`, `--font-font-weight-regular`, `--components-toggle-switcher-border-radius_switcher`, `--offset-offset_xs`, `--offset-offset_3xs`, `--components-toggle-switcher-width_switcher-small`, `--components-toggle-switcher-height_horizontal_switcher-small`, `--components-toggle-switcher-width_switcher-big`, `--components-toggle-switcher-height_horizontal_-switcher-big`, `--components-toggle-switcher-marker_big-size_switcher`, `--border-unaccented_border-color`, `--icon-unaccented_icon-color`, `--icon-unaccented_hover_icon-color`, `--background-contrast-primary_color`, `--background-contrast-primary_hover_color`, `--components-toggle-selected_text-color_switcher`, `--background-background-color`, `--extra-unaccented_color`, `--text-readonly_text-color`, `--background-readonly_background-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#switch) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/switch/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/switch/README.md#L1-L11) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/switch/README.md#L12-L20) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/switch/README.md#L21-L33) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/switch/README.md#L34-L73) |
| Ограничения источника | [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/switch/README.md#L74-L80) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/switch/README.md#L81-L91) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/switch/README.md#L92-L95) |

## Чего не хватает

Не описаны resetValue, вертикальная дорожка, дополнительная подпись и статусы валидации.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
