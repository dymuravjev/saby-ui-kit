# Saby UI Kit

Каталог интерфейсных компонентов Saby, их внешнего вида и поведения.

[Открыть мини-сайт](https://dymuravjev.github.io/saby-ui-kit/) · [Чего не хватает](rules/source-gaps.md) · [Ревизия источника](foundations/source.md)

- [Устройство репозитория](rules/README.md)
- [Как передать эталон и добавить компонент](rules/workflow.md)
- [Шаблон карточки](rules/component-spec.md)
- [Токены и шрифты](foundations/README.md)

## Локальный просмотр

Требуется Node.js 18 или новее. Получите репозиторий вместе с закреплённой библиотекой и запустите каталог из его корня.

```sh
git clone --recurse-submodules https://github.com/dymuravjev/saby-ui-kit.git
cd saby-ui-kit
node tools/catalog.mjs
node tools/serve.mjs
```

Откройте [локальный каталог](http://127.0.0.1:4173/). Для существующей копии библиотеку можно получить командой `git submodule update --init`. Внешние зависимости npm для сборки и просмотра не требуются.

