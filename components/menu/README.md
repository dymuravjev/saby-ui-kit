# Меню

## Паспорт

С заголовком или подвалом. Вложенные пункты отображаются с отступом.

Раздел — Стандартные. ID `menu`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Панель, секция пунктов, группа выбора и подвал |
| Атомы | Подпись, иконка, чекбокс, радиомаркер, крестик |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Меню с заголовком или подвалом; команды, множественный или одиночный выбор, вложенные списки.

## Состояния и переходы

Чекбокс оставляет панель открытой. Радиопункт закрывает popover. Escape и клик снаружи обрабатывает браузер.

Обозначения состояний в CSS этой реализации: `:hover`, `.is-hover`, `:checked`, `:focus-visible`.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/menu/menu.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--offset-offset_2xl`, `--offset-offset_m`, `--offset-offset_s`, `--border-radius-border-radius_s`, `--components-popuptemplate-background-color_sticky`, `--text-text-color`, `--blur-shadow-blur_a`, `--color-shadow-color_a`, `--font-font-family-default`, `--offset-offset_xs`, `--components-popup-menu-header_min-height_sticky`, `--text-label_text-color`, `--components-popup-menu-item_height_menu`, `--components-popup-menu-item_border-radius`, `--font-font-size-font-size_xl`, `--components-dropdownpopup-item_hover_background-color_menu`, `--offset-offset_3xs`, `--background-background-color`, `--extra-marker_color`, `--components-button-icon-offset_button`, `--icon-secondary_icon-color`, `--icon-font-family-s_icon_font-family`, `--icon-icon_size-icon-size_s`, `--offset-offset_st`, `--inline_height-inline_height_l`, `--background-opacity-translucent_background-color`, `--icon-contrast_icon-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#menu) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/menu/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/menu/README.md#L1-L4) |
| HTML и подключение | [Подключение и состав панели](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/menu/README.md#L5-L10) |
| Логика и компоновка | [Закрытие и размеры](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/menu/README.md#L11-L12) |
| Варианты и состояния | [Множественный и одиночный выбор](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/menu/README.md#L13-L16) |
| HTML и подключение | [Рабочий пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/menu/README.md#L17-L18) |

## Чего не хватает

Для заголовка 14 px и отступа вложения 20 px нужны токены либо подтверждение исключений. Проверить управление фокусом в целевом экране.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.

