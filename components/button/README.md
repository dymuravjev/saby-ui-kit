# Кнопка

## Паспорт

8 видов, стили, размеры m, xl и 5xl, кнопка-иконка.

Раздел — Стандартные. ID `button`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Пара иконки и подписи / пользовательская композиция |
| Атомы | Текст, глиф или SVG, необязательный счётчик |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Восемь оформлений, палитра, размер и независимый состав произвольной разметки.

- inlineHeight — m · 24, l · 28, xl · 32, 5xl · 48

## Состояния и переходы

Наведение и нажатие меняют оформление корня. В проектном примере Enter и пробел вызывают одну команду, недоступная команда заблокирована.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| filled .btn--filled 17890:2772 | primary · secondary · success · danger · warning · info · default · unaccented · pale · brand | покой · hover · press · readOnly |
| outlined .btn--outlined 17890:183 | primary · secondary · success · danger · warning · info · default | покой · hover · press · readOnly |
| same_outlined .btn--same-outlined 25998:11229 | primary · secondary · success · danger · warning · info · default · brand | покой · hover · press · readOnly |
| same .btn--same 22394:7808 | primary · secondary · success · danger · warning · info · unaccented | покой · hover · press · readOnly |
| ghost .btn--ghost 17890:9751 | primary · secondary · success · danger · warning · info · default · unaccented · link · label | покой · hover · press · readOnly |
| link .btn--link 17890:5961 | primary · secondary · success · danger · warning · info · default · unaccented · link · label · brand · link + underline | покой · hover · press · readOnly |
| square .btn--square 17890:11474 | primary · secondary · success · danger · warning · info · default | покой · hover · press · readOnly |
| translucent .btn--translucent 17890:4742 | dark · light | покой · hover · press · readOnly |

Обозначения состояний в CSS этой реализации: `.is-hover`, `:hover`, `.is-active`, `:active`, `.is-readonly`, `:disabled`.

Наборы образцов на странице: filled .btn--filled 17890:2772 · outlined .btn--outlined 17890:183 · same_outlined .btn--same-outlined 25998:11229 · same .btn--same 22394:7808 · ghost .btn--ghost 17890:9751 · link .btn--link 17890:5961 · square .btn--square 17890:11474 · translucent .btn--translucent 17890:4742.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/button/button.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--inline_height-inline_height_xl`, `--components-button-padding-horizontal_xl_button`, `--font-font-size-font-size_xl`, `--icon-icon_size-icon-size_m`, `--offset-offset_s`, `--icon-font-family-m_icon_font-family`, `--components-button-border-radius_button`, `--blur-shadow-blur_d`, `--color-shadow-color_d`, `--blur-shadow-blur_b`, `--color-shadow-color_b`, `--font-font-family-default`, `--font-font-weight-regular`, `--inline_height-inline_height_m`, `--components-button-padding-horizontal_m_button`, `--font-font-size-font-size_m`, `--icon-icon_size-icon-size_s`, `--components-button-icon-offset_button`, `--icon-font-family-s_icon_font-family`, `--inline_height-inline_height_l`, `--offset-offset_m`, `--font-font-size-font-size_l`, `--inline_height-inline_height_5xl`, `--components-button-padding-horizontal_5xl_button`, `--font-font-size-font-size_3xl`, `--icon-icon_size-icon-size_l`, `--icon-font-family-l_icon_font-family`, `--background-contrast-primary_color`, `--background-contrast-primary_hover_color`, `--background-contrast-primary_active_color`, `--border-primary_border-color`, `--border-primary_hover_border-color`, `--components-button-outlined-same-border-primary_outlined-same_border-color_button`, `--background-primary_background-color`, `--background-same-primary_same_background-color`, `--background-same-primary_hover_same_background-color`, `--background-same-primary_active_same_background-color`, `--text-primary_text-color`, `--text-primary_hover_text-color`, `--icon-primary_icon-color`, `--icon-primary_hover_icon-color`, `--components-button-secondary_contrast_background-color_button`, `--background-contrast-secondary_hover_color`, `--background-contrast-secondary_active_color`, `--background-contrast-secondary_color`, `--border-secondary_border-color`, `--border-secondary_hover_border-color`, `--components-button-outlined-same-border-secondary_outlined-same_border-color_button`, `--components-button-outlined-same-border-secondary_outlined-same_hover-border-color_button`, `--background-secondary_background-color`, `--background-same-secondary_same_background-color`, `--background-same-secondary_hover_same_background-color`, `--background-same-secondary_active_same_background-color`, `--text-secondary_text-color`, `--text-secondary_hover_text-color`, `--icon-secondary_icon-color`, `--icon-secondary_hover_icon-color`, `--background-contrast-success_color`, `--background-contrast-success_hover_color`, `--background-contrast-success_active_color`, `--border-success_border-color`, `--border-success_hover_border-color`, `--components-button-outlined-same-border-success_outlined-same_border-color_button`, `--background-success_background-color`, `--background-same-success_same_background-color`, `--background-same-success_hover_same_background-color`, `--background-same-success_active_same_background-color`, `--text-success_text-color`, `--text-success_hover_text-color`, `--icon-success_icon-color`, `--icon-success_hover_icon-color`, `--background-contrast-danger_color`, `--background-contrast-danger_hover_color`, `--background-contrast-danger_active_color`, `--border-danger_border-color`, `--border-danger_hover_border-color`, `--components-button-outlined-same-border-danger_outlined-same_border-color_button`, `--background-danger_background-color`, `--background-same-danger_same_background-color`, `--background-same-danger_hover_same_background-color`, `--background-same-danger_active_same_background-color`, `--text-danger_text-color`, `--text-danger_hover_text-color`, `--icon-danger_icon-color`, `--icon-danger_hover_icon-color`, `--background-contrast-warning_color`, `--background-contrast-warning_hover_color`, `--background-contrast-warning_active_color`, `--border-warning_border-color`, `--border-warning_hover_border-color`, `--components-button-outlined-same-border-warning_outlined-same_border-color_button`, `--background-warning_background-color`, `--background-same-warning_same_background-color`, `--background-same-warning_hover_same_background-color`, `--background-same-warning_active_same_background-color`, `--text-warning_text-color`, `--text-warning_hover_text-color`, `--icon-warning_icon-color`, `--icon-warning_hover_icon-color`, `--background-contrast-info_color`, `--background-contrast-info_hover_color`, `--background-contrast-info_active_color`, `--border-info_border-color`, `--border-info_hover_border-color`, `--components-button-outlined-same-border-info_outlined-same_border-color_button`, `--background-info_background-color`, `--background-same-info_same_background-color`, `--background-same-info_hover_same_background-color`, `--background-same-info_active_same_background-color`, `--text-info_text-color`, `--text-info_hover_text-color`, `--icon-info_icon-color`, `--icon-info_hover_icon-color`, `--text-unaccented_text-color`, `--text-unaccented_hover_text-color`, `--icon-unaccented_icon-color`, `--icon-unaccented_hover_icon-color`, `--extra-unaccented_color`, `--text-link_text-color`, `--text-link_hover_text-color`, `--icon-link_icon-color`, `--icon-link_hover_icon-color`, `--text-label_text-color`, `--text-label_hover_text-color`, `--icon-label_icon-color`, `--icon-label_hover_icon-color`, `--extra-brand_color`, `--extra-brand_hover_color`, `--text-text-color`, `--text-hover_text-color`, `--icon-icon-color`, `--icon-hover_icon-color`, `--text-contrast_text-color`, `--icon-contrast_icon-color`, `--extra-brand_active_color`, `--components-button-default_contrast_background-color_button`, `--background-active_background-color`, `--background-contrast-unaccented_contrast_background-color`, `--background-contrast-unaccented_hover_contrast_background-color`, `--background-contrast-unaccented_active_contrast_background-color`, `--background-contrast-pale_color`, `--background-contrast-pale_hover_color`, `--border-hover_border-color`, `--background-background-color`, `--helper-button-brand_background-color`, `--border-radius-border-radius_xs`, `--offset-offset_2xs`, `--border-radius-border-radius_2xs`, `--border-unaccented_border-color`, `--components-button-translucent_background-color_button`, `--components-button-translucent_hover_background-color_button`, `--components-button-translucent_active_background-color_button`, `--background-opacity-translucent_background-color_light`, `--background-opacity-translucent_hover_background-color_light`, `--background-opacity-translucent_active_background-color_light`, `--border-readonly_border-color`, `--text-readonly_text-color`, `--icon-readonly_icon-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#button) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/button/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

[Проектная спецификация кнопки на div](project.md) и [проектный пример](example/index.html). Исходная реализация MarieSmi использует button.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/button/README.md#L1-L9) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/button/README.md#L10-L21) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/button/README.md#L22-L46) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/button/README.md#L47-L82) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/button/README.md#L83-L100) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/button/README.md#L101-L104) |

## Чего не хватает

Источник использует нативную кнопку; для проектного div нужна визуальная сверка всех видов, фокуса и пользовательских композиций.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
