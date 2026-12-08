# Інтерактивна історія розвитку ШІ

Українська хронологія з короткими історіями та розгортними технічними поясненнями. Сайт працює без збірки й залежностей.

## Перегляд

Запустіть `python3 -m http.server 8000` у корені сайту й відкрийте `http://localhost:8000`. Для публікації на GitHub Pages оберіть **Settings → Pages → Deploy from a branch → main → / (root)**.

## Нова подія

Додайте об’єкт до масиву `events` відповідної епохи у `events.js`. Укажіть унікальний `id` латиницею, числовий `year`, `title`, короткий `story`, докладний `detail` і `source` як пару з назви та URL. Порядок карток визначає рік. Для нової епохи додайте запис з `id`, `start`, `period`, `title`, `color`, `intro` і `events`.

Оформлення спирається на [Editorial Grid / Magazine і Parallax Storytelling з UI/UX Pro Max](https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/src/ui-ux-pro-max/data/styles.csv). Рух фонових шарів враховує `prefers-reduced-motion`.
