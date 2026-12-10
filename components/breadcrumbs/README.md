# Хлебные крошки

## Паспорт

Путь до текущей папки; с кнопкой «Назад» — шапка проводника. Длинный путь сворачивается в «…».

Раздел — Стандартные. ID `breadcrumbs`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Цепочка сегментов / шапка пути |
| Атомы | Подпись, разделитель, многоточие, стрелка назад |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Полный путь и сокращённый путь; совместное использование с командой возврата.

- fontSize — xs · 12, s · 13, m · 14, l · 15
- fontColorStyle — label, link

## Состояния и переходы

При недостатке ширины часть пути скрывается за многоточием. Правило выбора скрытых сегментов описано отдельно в исходнике.

Таблицы, показанные в загруженном каталоге при исходных настройках:

| Группа | Строки образцов | Столбцы состояний или значений |
|---|---|---|
| Только крошки .breadcrumbs | readOnly | покой · ДискСайтыШеф-Экспресс...Изображения |

Обозначения состояний в CSS этой реализации: `:hover`, `.is-hover`, `.is-readonly`.

Примечания к демонстрации:

- Последняя крошка не шире половины, остальные обрезаются; когда места не хватает, справа от них появляется «…». Рамка — ширина 360 и 640.
- Текущая папка — на кнопке «Назад» (компонент back), в крошках её нет; «домик» ведёт в корень.

Наборы образцов на странице: Только крошки .breadcrumbs · Длинный путь .breadcrumbs__dots · С кнопкой «Назад» .breadcrumbs-path.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/breadcrumbs/breadcrumbs.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--inline_height-inline_height_default`, `--font-font-size-font-size_xs`, `--text-label_text-color`, `--text-label_hover_text-color`, `--background-background-color`, `--icon-icon_size-icon-size_s`, `--font-font-family-default`, `--font-font-weight-regular`, `--font-font-size-font-size_s`, `--font-font-size-font-size_m`, `--font-font-size-font-size_l`, `--text-link_text-color`, `--text-link_hover_text-color`, `--offset-offset_3xs`, `--offset-offset_s`, `--icon-font-family-s_icon_font-family`, `--offset-offset_m`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#breadcrumbs) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/breadcrumbs/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/breadcrumbs/README.md#L1-L12) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/breadcrumbs/README.md#L13-L22) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/breadcrumbs/README.md#L23-L62) |
| Логика и компоновка | [Сворачивание в «…»](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/breadcrumbs/README.md#L63-L73) |
| Варианты и состояния | [Классы](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/breadcrumbs/README.md#L74-L100) |
| Ограничения источника | [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/breadcrumbs/README.md#L101-L108) |
| Ограничения источника | [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/breadcrumbs/README.md#L109-L116) |
| HTML и подключение | [Пример](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/breadcrumbs/README.md#L117-L120) |

## Чего не хватает

Требуют уточнения цвет наведения ссылок и поведение меню скрытого пути для целевого прототипа.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
