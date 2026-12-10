# Вспомогательная область

## Паспорт

Рамка прототипа: шапка, сцена и панель сценариев.

Раздел — Компоненты конструктора. ID `demo-frame`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Шапка демо, сцена и панель сценариев |
| Атомы | Заголовок, версия, статус, ссылка и команда |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Настраиваемая сцена; необязательная шапка и панель сценариев.

## Состояния и переходы

Сцена и панели масштабируются вместе относительно viewport, размеры задаёт вызывающий прототип.

Обозначения состояний в CSS этой реализации: `:disabled`, `.is-on`, `:hover`.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/demo-frame/demo-frame.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--text-text-color`, `--icon-primary_icon-color`, `--text-label_text-color`, `--text-unaccented_hover_text-color`, `--background-background-color`, `--blur-shadow-blur_d`, `--color-shadow-color_d`, `--icon-label_icon-color`, `--extra-item_selected_color`, `--extra-item_selected_icon-color`, `--background-contrast_background-color`, `--border-unaccented_border-color`, `--background-contrast-primary_color`, `--components-toggle-text-color_switcher`, `--components-toggle-selected_text-color_switcher`, `--text-secondary_text-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#demo-frame) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/demo-frame/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/demo-frame/README.md#L1-L27) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/demo-frame/README.md#L28-L46) |
| Варианты и состояния | [Сцена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/demo-frame/README.md#L47-L60) |
| HTML и подключение | [Запуск](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/demo-frame/README.md#L61-L141) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/demo-frame/README.md#L142-L145) |

## Чего не хватает

Проверить минимальную читаемую ширину и доступность управления после масштабирования.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
