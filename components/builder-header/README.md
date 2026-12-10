# Шапка

## Паспорт

Шапка окна конструктора: название, размеры экрана, история, масштаб, «Изменить» и «Сохранить».

Раздел — Компоненты конструктора. ID `builder-header`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Группы устройств, истории, масштаба и команд |
| Атомы | Название, глиф устройства, процент, дата, аватар |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Чтение и редактирование; состав команд зависит от переданных опций.

## Состояния и переходы

Редактирование и сохранение переключают режим; обработчик может отклонить переход. Доступность команд истории задаётся отдельно.

Примечания к демонстрации:

- «Изменить» и «Сохранить» переключают режим, «+» и «−» меняют масштаб, клик по проценту сбрасывает его к 100, размер экрана выбирается.
- Размеры экрана, масштаб, последняя редакция, «Изменить», крестик.
- История с разделителем, масштаб, «Сохранить», крестик. Фон окна задаёт прототип.
- Состояния — у самих компонентов. Шапка задаёт только размер «Изменить» и «Сохранить» (116 × 26) и зелёный кружок галочки.

Наборы образцов на странице: Живая шапка BuilderHeader.mount · Чтение .bhd · Редактирование .bhd--editing · Компоненты кита в шапке button · tumbler · close-button.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-header/builder-header.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--inline_height-inline_height_4xl`, `--offset-offset_st`, `--offset-offset_xl`, `--font-font-family-default`, `--font-font-size-font-size_m`, `--font-font-weight-regular`, `--text-text-color`, `--offset-offset_m`, `--offset-offset_s`, `--font-font-size-font-size_l`, `--icon-icon_size-icon-size_m`, `--icon-font-family-m_icon_font-family`, `--icon-label_icon-color`, `--offset-offset_2xs`, `--inline_height-inline_height_m`, `--extra-unaccented_separator_color`, `--offset-offset_xs`, `--border-radius-border-radius_3xs`, `--background-contrast-pale_color`, `--offset-offset_3xs`, `--components-button-border-radius_button`, `--icon-icon_size-icon-size_s`, `--icon-font-family-s_icon_font-family`, `--icon-contrast_icon-color`, `--background-contrast-success_color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#builder-header) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-header/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-header/README.md#L1-L12) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-header/README.md#L13-L27) |
| Варианты и состояния | [Состав](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-header/README.md#L28-L58) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-header/README.md#L59-L95) |
| Логика и компоновка | [JS](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-header/README.md#L96-L137) |

## Чего не хватает

Нужно проверить адресата фокуса после перестроения шапки и результат ошибок сохранения в продукте.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
