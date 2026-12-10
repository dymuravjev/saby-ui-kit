# Плавающий тулбар

## Паспорт

Стили default, info и success, кнопки-иконки, удаление, подтверждение, подпись со стрелкой.

Раздел — Компоненты конструктора. ID `toolbar`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Группы команд, блок подписи и разделитель |
| Атомы | Иконка, текст, стрелка, крестик, галочка |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Default, info, contrast, unaccented и success; команды, подпись, разделители.

## Состояния и переходы

Выбранное состояние и наведение меняют оформление; палитра влияет на иконки отдельных команд.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| toolbar .tb 854:7144 | info · contrast · unaccented · success | style |
| Bricks/button .tb__btn 854:7089 | info · contrast · unaccented · success | покой · hover · select · select + hover |
| с подписью и стрелкой .tb__caption .tb__arrow 854:7089 | info · contrast · unaccented · success | покой · hover · select · select + hover |
| Bricks/deleteButton .tb__btn--delete 870:26168 | info · contrast · unaccented · success | покой · hover |
| _Bricks/successButton .tb__btn--success 1600:291 | info · contrast · unaccented · success | покой · hover |
| separator .tb__sep 854:7136 | default · contrast | style |

Обозначения состояний в CSS этой реализации: `:focus-visible`, `:hover`, `.is-hover`, `[aria-pressed="true"]`, `.is-selected`.

Наборы образцов на странице: toolbar .tb 854:7144 · Bricks/button .tb__btn 854:7089 · с подписью и стрелкой .tb__caption .tb__arrow 854:7089 · Bricks/deleteButton .tb__btn--delete 870:26168 · _Bricks/successButton .tb__btn--success 1600:291 · separator .tb__sep 854:7136.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/toolbar/toolbar.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--background-info_hover_background-color`, `--background-info_active_background-color`, `--icon-icon-color`, `--icon-info_icon-color`, `--border-border-color`, `--offset-offset_3xs`, `--border-radius-border-radius_m`, `--background-background-color`, `--blur-shadow-blur_c`, `--color-shadow-color_c`, `--icon-secondary_icon-color`, `--border-info_border-color`, `--border-unaccented_border-color`, `--background-info_background-color`, `--background-contrast-pale_color`, `--background-same-info_active_same_background-color`, `--background-same-info_hover_same_background-color`, `--background-same-info_same_background-color`, `--background-contrast-pale_active_color`, `--background-unaccented_background-color`, `--background-same-success_hover_same_background-color`, `--background-same-success_active_same_background-color`, `--icon-success_icon-color`, `--background-success_hover_background-color`, `--border-success_border-color`, `--background-same-success_same_background-color`, `--offset-offset_2xs`, `--inline_height-inline_height_xl`, `--text-text-color`, `--font-font-family-default`, `--font-font-size-font-size_m`, `--font-font-weight-regular`, `--icon-danger_icon-color`, `--icon-icon_size-icon-size_m`, `--icon-font-family-m_icon_font-family`, `--icon-icon_size-icon-size_s`, `--icon-font-family-s_icon_font-family`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#toolbar) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/toolbar/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/toolbar/README.md#L1-L16) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/toolbar/README.md#L17-L27) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/toolbar/README.md#L28-L50) |
| Токены и шрифты | [Размеры](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/toolbar/README.md#L51-L56) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/toolbar/README.md#L57-L94) |
| Ограничения источника | [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/toolbar/README.md#L95-L104) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/toolbar/README.md#L105-L115) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/toolbar/README.md#L116-L119) |

## Чего не хватает

Сочетание select + hover для некоторых палитр построено по аналогии. Палитра «Редактор по месту» отсутствует.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
