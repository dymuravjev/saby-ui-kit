# Конструктор сайтов

## Паспорт

Окно редактора из компонентов кита: шапка, «Страницы», холст с виджетами, правый сайдбар с магазином.

Раздел — Конструктор. ID `builder-window`. Организм. Редакция — перенос опубликованных правил MarieSmi. Статус приёмки Saby — открыт.

## Состав организма

| Уровень | Состав |
|---|---|
| Молекулы | Шапка, панели страниц и свойств, холст, слой виджетов |
| Атомы | Подпись, иконка команды, индикатор выделения |

Разбор на части относится к структуре Saby. Точная вложенность, порядок и классы приведены в разметке источника.

## Варианты исполнения

Составное окно, панели в широкой и узкой компоновке.

## Состояния и переходы

Щелчок по виджету меняет выделение, Escape снимает его. Изменения холста отражаются на панели слоёв.

Обозначения состояний в CSS этой реализации: `.is-active`, `:hover`, `.is-hover`.

Примечания к демонстрации:

- Шапка, «Страницы», холст с виджетами и правый сайдбар — компоненты кита builder-header, left-sidebar, widget, right-sidebar и shop; окно задаёт только раскладку. Собрано BuilderWindow.mount: клик по виджету выделяет его, Esc снимает выделение, виджет из магазина встаёт на холст. Макета нет, раскладка из EditorWindow saby-components. Окно размером с ваш экран, уменьшено пропорционально, чтобы поместиться целиком — открыть пример на весь экран.

## Токены и шрифты

Связи частей и состояний с конкретными свойствами задают селекторы в [CSS компонента](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-window/builder-window.css). На сайте раздел «Токены и CSS» показывает селектор, свойство и выражение. Общие определения находятся в [токенах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/tokens.css) и [шрифтах](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/fonts/fonts.css).

Прямые ссылки CSS на известные токены: `--components-constructor-constructor_background-color`, `--text-text-color`, `--font-font-family-default`, `--font-font-size-font-size_m`, `--font-font-weight-regular`, `--offset-offset_s`, `--border-radius-border-radius_s`, `--background-background-color`, `--offset-offset_2xl`.

## HTML и изображение

[Страница компонента с вариантами](https://mariesmi.github.io/ui-kit/catalog/#builder-window) · [Исходная разметка примера](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-window/example/index.html). Для изображения выбирают конкретные тему, размер, вариант, данные и состояние; вид сверяют с соответствующим образцом. Для HTML используют ту же ревизию CSS, шрифтов и подключаемого JS.

## Правила исходной редакции

Каждый раздел исходного README привязан к блоку нашей карточки. На сайте его содержание доступно на вкладке «Правила источника».

| Блок карточки | Материал |
|---|---|
| Паспорт | [Назначение и происхождение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-window/README.md#L1-L12) |
| HTML и подключение | [Подключение](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-window/README.md#L13-L38) |
| HTML и подключение | [Разметка](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-window/README.md#L39-L62) |
| Логика и компоновка | [Холст с виджетами](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-window/README.md#L63-L89) |
| Варианты и состояния | [Состояния сайдбаров](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-window/README.md#L90-L95) |
| Логика и компоновка | [JS](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-window/README.md#L96-L137) |
| Логика и компоновка | [Узкое окно](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-window/README.md#L138-L144) |
| Логика и компоновка | [Слои](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/builder-window/README.md#L145-L174) |

## Чего не хватает

Источник собран из EditorWindow. Требуется независимый визуальный эталон составного окна и проверка переходов между панелями.

Открыта проверка полного набора сочетаний состояний и эталонных кадров в целевом интерфейсе. Приёмка владельцем и проверка соответствия каждому состоянию записываются отдельно.
