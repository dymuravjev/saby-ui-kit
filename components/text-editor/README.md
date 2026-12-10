# Окно текстового редактора

## Паспорт

Шапка, боковые панели, верхний тулбар и область документа.

Раздел — SabyDoc. ID `text-editor`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Шапка, панель команд, боковые панели и область документа |
| Атомы | Глиф команды, подпись, масштаб, редактируемый текст |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Слоты панелей, редактируемый или заблокированный документ, доступные или скрытые команды.

## Состояния и переходы

Нативный ввод через contenteditable. Команды отправляют события, обработчики форматирования и сохранения предоставляет прототип.

Обозначения состояний в CSS этой реализации: `.is-scrolled`, `:focus-visible`, `:disabled`, `.is-disabled`, `:hover`, `.is-hover`.

Примечания к демонстрации:

- Из table-widget: шапка, боковые панели, верхний тулбар и документ. Команды передаются прототипу. С Figma повторно не сверено.
- Команды передаются обработчику onAction.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/text-editor/text-editor.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--components-constructor-constructor_background-color`, `--icon-icon-color`, `--text-text-color`, `--background-background-color`, `--background-contrast-success_color`, `--inline_height-inline_height_4xl`, `--font-font-family-default`, `--font-font-size-font-size_m`, `--font-font-weight-regular`, `--offset-offset_m`, `--offset-offset_st`, `--offset-offset_xl`, `--offset-offset_2xs`, `--offset-offset_s`, `--offset-offset_xs`, `--border-radius-border-radius_s`, `--inline_height-inline_height_3xl`, `--offset-offset_3xs`, `--offset-offset_l`, `--background-unaccented_background-color`, `--offset-offset_2xl`, `--offset-offset_3xl`, `--inline_height-inline_height_5xl`, `--font-font-size-font-size_xl`, `--extra-focused_border-color`, `--icon-font-family-m_icon_font-family`, `--icon-icon_size-icon-size_m`, `--icon-secondary_icon-color`, `--icon-font-family-s_icon_font-family`, `--icon-icon_size-icon-size_st`, `--icon-icon_size-icon-size_s`, `--icon-icon_size-icon-size_xs`, `--font-font-size-font-size_l`, `--inline_height-inline_height_xl`, `--components-button-border-radius_button`, `--icon-secondary_hover_icon-color`, `--text-secondary_text-color`, `--border-radius-border-radius_3xs`, `--components-button-outlined-same-border-success_outlined-same_border-color_button`, `--background-contrast-success_hover_color`, `--icon-primary_hover_icon-color`, `--border-radius-border-radius_l`, `--border-radius-border-radius_2xs`, `--border-unaccented_border-color`, `--background-info_background-color`, `--text-info_text-color`, `--font-font-size-font-size_xs`, `--icon-contrast_icon-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#text-editor) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/text-editor/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/text-editor/README.md#L1-L13) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/text-editor/README.md#L14-L44) |
| Логика и компоновка | [API](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/text-editor/README.md#L45-L95) |

## Чего не хватает

Нет отдельного эталона нажатия; часть hover-цветов приблизительна. Нужно описать прикладное выполнение команд.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
