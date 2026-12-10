# Магазин

## Паспорт

Виджеты трёх размеров, разделы с превью, расширенный вид с деревом категорий.

Раздел — Компоненты конструктора. ID `shop`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Список виджетов, карточка магазина и дерево категорий |
| Атомы | Превью, название, глиф команд, счётчик категории |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Малый, средний и большой виджет; обычный и расширенный магазин.

## Состояния и переходы

Выбор позиции передаётся вызывающему конструктору, расширенный режим добавляет дерево категорий.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| Виджет магазина .shop__widget 1517:29714 | small · medium · big · big · заголовок и описание | Default · Hover |

Обозначения состояний в CSS этой реализации: `.is-expanded`, `:hover`, `.is-hover`.

Примечания к демонстрации:

- Рабочий магазин на shop.js: кнопка рядом с названием раскрывает дерево категорий, магазин раздвигается влево поверх страницы. Клик по виджету и по категории передаётся прототипу — здесь он пишется под сценой. Превью крупных виджетов — слот, в каталоге в нём картинка виджета.
- Нажмите на виджет или категорию.
- Дерево категорий — компонент master-list кита в слоте .shop__master; в шапке появляется кнопка фильтра.

Наборы образцов на странице: Магазин .shop 1517:69549 · Основные возможности · Открытие расширенного .shop.is-expanded 1517:69554 · Виджет магазина .shop__widget 1517:29714.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/shop.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--border-info_border-color`, `--border-radius-border-radius_s`, `--background-unaccented_background-color`, `--font-font-family-default`, `--font-font-size-font-size_m`, `--font-font-weight-regular`, `--text-text-color`, `--offset-offset_2xs`, `--blur-shadow-blur_a`, `--color-shadow-color_a`, `--blur-shadow-blur_a2`, `--components-button-border-radius_button`, `--inline_height-inline_height_m`, `--icon-font-family-s_icon_font-family`, `--icon-icon_size-icon-size_s`, `--icon-label_icon-color`, `--icon-label_hover_icon-color`, `--inline_height-inline_height_xl`, `--icon-font-family-m_icon_font-family`, `--icon-icon_size-icon-size_m`, `--icon-secondary_icon-color`, `--offset-offset_s`, `--offset-none`, `--offset-offset_m`, `--font-font-size-font-size_xl`, `--font-font-weight-bold`, `--offset-offset_l`, `--background-background-color`, `--offset-offset_xs`, `--offset-offset_3xs`, `--font-font-size-font-size_xs`, `--text-unaccented_text-color`, `--background-same-info_same_background-color`, `--icon-info_icon-color`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#shop) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/README.md#L1-L11) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/README.md#L12-L29) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/README.md#L30-L78) |
| Варианты и состояния | [Виджет магазина](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/README.md#L79-L119) |
| Логика и компоновка | [Расширенный магазин](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/README.md#L120-L131) |
| Логика и компоновка | [Поведение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/README.md#L132-L158) |
| Ограничения источника | [Что не входит](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/README.md#L159-L164) |
| Ограничения источника | [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/README.md#L165-L172) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/README.md#L173-L183) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/README.md#L184-L188) |

## Чего не хватает

Не хватает исходных превью, поведения фильтра и поиска. Наведение отдельных команд в источнике задано предположением.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
