# Чего не хватает

Сверены 27 маршрутов, 27 папок компонентов и четыре страницы основ исходного каталога. Ниже отделены ограничения источника и вопросы проверки в Saby. Наличие демонстрации подтверждает доступность примера. Решения по неизвестным состояниям и приёмке принимает владелец.

## Общие пробелы

- Полная проверка каждого сочетания вида, состояния, темы, размера и пользовательского наполнения ещё не проведена. В карточках приведены наблюдаемые матрицы, CSS и доступные сценарии.
- В источнике встречаются размеры, прозрачности и смещения без токена. Их перечисляют соответствующие разделы README и комментарии CSS. Для шрифтов SF Pro и sbis-mobile-icons исходник сообщает об отсутствии файлов.
- Для генерации изображений доступны воспроизводимые HTML-образцы. Отдельного утверждённого набора кадров на каждое сочетание и целевых результатов визуальной сверки пока нет.
- Область применения продуктовых исключений, реальное выполнение команд, управление фокусом и граничные размеры требуют проверки там, где их оставляет открытыми конкретная карточка.

## По компонентам

| Компонент | Ограничение или вопрос |
|---|---|
| [Конструктор сайтов](../components/builder-window/README.md) | Источник собран из EditorWindow. Требуется независимый визуальный эталон составного окна и проверка переходов между панелями. |
| [Виджет](../components/widget/README.md) | Оформление success и часть поведения уровня 2 получены по аналогии. Нужны подтверждённые эталоны сочетаний. |
| [Плавающий тулбар](../components/toolbar/README.md) | Сочетание select + hover для некоторых палитр построено по аналогии. Палитра «Редактор по месту» отсутствует. |
| [Шапка](../components/builder-header/README.md) | Нужно проверить адресата фокуса после перестроения шапки и результат ошибок сохранения в продукте. |
| [Левый сайдбар](../components/left-sidebar/README.md) | Источник исключает перетаскивание страниц и окна настройки. Нужна проверка клавиатурного сценария меню. |
| [Правый сайдбар](../components/right-sidebar/README.md) | Перечень типов и состояний строк неполон; отдельно сверить Disable, Edit и редкие типы записей. |
| [Магазин](../components/shop/README.md) | Не хватает исходных превью, поведения фильтра и поиска. Наведение отдельных команд в источнике задано предположением. |
| [Вспомогательная область](../components/demo-frame/README.md) | Проверить минимальную читаемую ширину и доступность управления после масштабирования. |
| [Окно редактора свойств](../components/property-editor/README.md) | Уточнить несколько значений в тени и фоне, прозрачность и функциональность недоступных инструментов выбора цвета. |
| [PropertyGrid](../components/pg-editors/README.md) | Несколько значений тени и фона не перенесены. Картинка, градиент, текстура и пипетка представлены частично. |
| [Кнопка](../components/button/README.md) | Источник использует нативную кнопку; для проектного div нужна визуальная сверка всех видов, фокуса и пользовательских композиций. |
| [Чекбокс](../components/checkbox/README.md) | Уточнить продуктовый эталон клавиатурного фокуса и подтвердить ограничения readOnly по видам. |
| [Чипсы](../components/chips/README.md) | Требуют решения различие исходного размера и область применения readOnly для неконтрастных видов. |
| [Поля ввода](../components/input/README.md) | Поведение плавающей метки частично предположено. Для многострочного поля нет отдельного эталона фокуса. |
| [Мастер-список](../components/master-list/README.md) | Нет эталонов фокуса и disabled. Следует подтвердить свёрнутый заголовок группы и ограничения встроенного переключателя. |
| [Кнопка закрытия](../components/close-button/README.md) | Уточнить ширину externalWide в контейнере и восстановление фокуса после закрытия панели. |
| [Кнопка-стрелка](../components/arrow-button/README.md) | Для круглой полупрозрачной кнопки отсутствуют токены цвета стрелки; поведение readOnly зависит от вида. |
| [Кнопка «Назад»](../components/back/README.md) | Не перенесены fade, вставка перед подписью и часть размеров и палитр. |
| [Хлебные крошки](../components/breadcrumbs/README.md) | Требуют уточнения цвет наведения ссылок и поведение меню скрытого пути для целевого прототипа. |
| [Поле выбора](../components/combobox/README.md) | Не хватает поведения у края окна, прокрутки меню и полного клавиатурного сценария выбора. |
| [Меню](../components/menu/README.md) | Для заголовка 14 px и отступа вложения 20 px нужны токены либо подтверждение исключений. Проверить управление фокусом в целевом экране. |
| [Переключатель](../components/switch/README.md) | Не описаны resetValue, вертикальная дорожка, дополнительная подпись и статусы валидации. |
| [Тумблер](../components/tumbler/README.md) | Нет анимации подложки, allowEmptySelection и части опций оформления и ширины. |
| [Вкладки](../components/tabs/README.md) | Не перенесены вертикальная компоновка, переполнение в «Ещё» и анимация перемещения маркера. |
| [Аккордеон и сайдбар](../components/accordion/README.md) | Уточнить навигацию в подменю, действия счётчиков и правила быстрого создания. Источник перечисляет эти функции среди отличий от Saby. |
| [Тень прокрутки](../components/scroll-shadow/README.md) | Левый и правый варианты отсутствуют в реализации. Для вертикальных теней требуется подтверждение сопоставления цветов с токенами. |
| [Окно текстового редактора](../components/text-editor/README.md) | Нет отдельного эталона нажатия; часть hover-цветов приблизительна. Нужно описать прикладное выполнение команд. |

## Границы, перечисленные авторами источника

Ссылки ниже ведут к полным спискам исключений, допущений и значений без токенов закреплённой ревизии. На сайте они также раскрываются на вкладке «Пробелы» соответствующей карточки.

- **Аккордеон и сайдбар** — [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/accordion/README.md#L301-L313) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/accordion/README.md#L314-L325)
- **Кнопка-стрелка** — [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/arrow-button/README.md#L72-L80) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/arrow-button/README.md#L81-L91)
- **Кнопка «Назад»** — [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/back/README.md#L69-L77) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/back/README.md#L78-L86)
- **Хлебные крошки** — [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/breadcrumbs/README.md#L101-L108) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/breadcrumbs/README.md#L109-L116)
- **Кнопка** — [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/button/README.md#L83-L100)
- **Чекбокс** — [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/checkbox/README.md#L69-L79)
- **Чипсы** — [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/chips/README.md#L101-L113) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/chips/README.md#L114-L122)
- **Кнопка закрытия** — [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/close-button/README.md#L61-L66) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/close-button/README.md#L67-L70)
- **Поле выбора** — [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/combobox/README.md#L85-L93) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/combobox/README.md#L94-L101)
- **Поля ввода** — [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/input/README.md#L84-L94)
- **Левый сайдбар** — [Что не входит](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L211-L216) · [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L217-L225) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/left-sidebar/README.md#L226-L237)
- **Мастер-список** — [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/master-list/README.md#L91-L103) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/master-list/README.md#L104-L113)
- **PropertyGrid** — [Что не вошло](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/pg-editors/README.md#L89-L93)
- **Окно редактора свойств** — [Что не вошло](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/property-editor/README.md#L206-L210)
- **Правый сайдбар** — [Что не входит](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L238-L246) · [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L247-L256) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/right-sidebar/README.md#L257-L270)
- **Магазин** — [Что не входит](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/README.md#L159-L164) · [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/README.md#L165-L172) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/shop/README.md#L173-L183)
- **Переключатель** — [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/switch/README.md#L74-L80) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/switch/README.md#L81-L91)
- **Вкладки** — [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tabs/README.md#L101-L110) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tabs/README.md#L111-L122)
- **Плавающий тулбар** — [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/toolbar/README.md#L95-L104) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/toolbar/README.md#L105-L115)
- **Тумблер** — [Отличия от Saby](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tumbler/README.md#L98-L105) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/tumbler/README.md#L106-L114)
- **Виджет** — [Допущения](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/widget/README.md#L127-L148) · [Значения без токена](https://github.com/MarieSmi/ui-kit/blob/69177cfce249df9ef506da7a8d4aa762e4c24bd7/components/widget/README.md#L149-L159)
