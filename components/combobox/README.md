# Поле выбора

## Паспорт

Выбор значения из списка со стрелкой — в оформлении поля ввода. Меню открывается под полем.

Раздел — Стандартные. ID `combobox`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Поле выбора / меню вариантов |
| Атомы | Подпись, значение, стрелка и строка меню |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Поле со стрелкой и меню под ним; размеры m, l, xl.

- inlineHeight — m · 24, l · 28, xl · 32
- borderVisibility — partial, visible, hidden

## Состояния и переходы

Исходный CSS рисует поле и меню. Открытие, управление списком и перенос значения в поле реализует интеграция.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| Поле .combobox | со значением · пустое | покой · hover · открыто · readOnly · invalid |
| На сером фоне .combobox--contrast | со значением · пустое | покой · hover · открыто · readOnly · invalid |

Обозначения состояний в CSS этой реализации: `:hover`, `:focus-within`, `.is-hover`, `.is-open`, `.is-invalid`, `.is-readonly`, `:disabled`, `.is-selected`, `[aria-selected="true"]`.

Примечания к демонстрации:

- Меню показывает и прячет прототип атрибутом hidden. Здесь оно открыто; пункт можно выбрать.

Наборы образцов на странице: Поле .combobox · На сером фоне .combobox--contrast · Меню .combobox__menu.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/combobox/combobox.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--inline_height-inline_height_default`, `--border-unaccented_border-color`, `--border-unaccented_hover_border-color`, `--text-text-color`, `--icon-unaccented_icon-color`, `--icon-unaccented_hover_icon-color`, `--offset-offset_xs`, `--offset-offset_s`, `--icon-icon_size-icon-size_2xs`, `--offset-offset_3xs`, `--font-font-family-default`, `--components-input-font-size-font-size_m_input`, `--font-font-weight-regular`, `--offset-offset_2xs`, `--icon-font-family-s_icon_font-family`, `--icon-icon_size-icon-size_s`, `--components-input-placeholder-color_inputtext`, `--components-input-padding-horizontal_inputtext`, `--background-background-color`, `--extra-separator_color`, `--inline_height-inline_height_m`, `--inline_height-inline_height_l`, `--inline_height-inline_height_xl`, `--extra-invalid_border-color`, `--border-readonly_border-color`, `--offset-offset_m`, `--border-radius-border-radius_s`, `--components-popuptemplate-background-color_sticky`, `--blur-shadow-blur_a2`, `--color-shadow-color_a`, `--blur-shadow-blur_a`, `--components-popup-menu-item_height_menu`, `--components-popup-menu-item_border-radius`, `--font-font-size-font-size_xl`, `--extra-marker_color`, `--components-dropdownpopup-item_hover_background-color_menu`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#combobox) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/combobox/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/combobox/README.md#L1-L12) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/combobox/README.md#L13-L22) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/combobox/README.md#L23-L41) |
| Логика и компоновка | [Меню](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/combobox/README.md#L42-L61) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/combobox/README.md#L62-L84) |
| Ограничения источника | [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/combobox/README.md#L85-L93) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/combobox/README.md#L94-L101) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/combobox/README.md#L102-L105) |

## Чего не хватает

Не хватает поведения у края окна, прокрутки меню и полного клавиатурного сценария выбора.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
