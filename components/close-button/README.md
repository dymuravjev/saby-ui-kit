# Кнопка закрытия

## Паспорт

Крестик закрытия окна или панели: пять видов, размеры s, m и l.

Раздел — Стандартные. ID `close-button`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Команда закрытия |
| Атомы | Крестик, рамка и подложка |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Пять видов оформления; размеры s, m и l.

- size — s · 24, m · 28, l · 32

## Состояния и переходы

Кнопка запрашивает закрытие своего окна или панели. CSS определяет состояния самой команды.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| Виды .close-button | toolButton · linkButton · functionalButton | покой · hover · press |
| Поверх картинки и снаружи окна .close-button--external | external · externalWide | покой · hover · press |

Обозначения состояний в CSS этой реализации: `:hover`, `.is-hover`, `:active`, `.is-active`.

Наборы образцов на странице: Виды .close-button · Поверх картинки и снаружи окна .close-button--external.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/close-button/close-button.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--inline_height-inline_height_l`, `--components-button-closebutton-icon_size-closebutton`, `--background-contrast-pale_color`, `--background-contrast-pale_hover_color`, `--icon-secondary_icon-color`, `--icon-secondary_hover_icon-color`, `--components-button-border-radius_button`, `--inline_height-inline_height_m`, `--inline_height-inline_height_xl`, `--components-popup-inline_height_closebutton`, `--background-contrast-pale_active_color`, `--background-opacity-translucent_background-color`, `--background-opacity-translucent_hover_background-color`, `--background-opacity-translucent_active_background-color`, `--icon-contrast_icon-color`, `--offset-offset_s`, `--air-air_m`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#close-button) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/close-button/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/close-button/README.md#L1-L10) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/close-button/README.md#L11-L19) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/close-button/README.md#L20-L27) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/close-button/README.md#L28-L60) |
| Ограничения источника | [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/close-button/README.md#L61-L66) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/close-button/README.md#L67-L70) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/close-button/README.md#L71-L74) |

## Чего не хватает

Уточнить ширину externalWide в контейнере и восстановление фокуса после закрытия панели.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
