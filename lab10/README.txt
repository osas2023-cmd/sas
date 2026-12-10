ЛАБОРАТОРНА РОБОТА №10 — Робота з циклами в JavaScript

1. Розпакуй архів і перенеси папку lab10 у свій проєкт з лабораторними.
2. Відкрий index.html у браузері (або Live Server у VS Code).
3. У методичці варіант визначається номером у журналі % 2:
   непарний номер — варіант 1, парний — варіант 2.
   Сторінка має перемикач і містить обидва варіанти.
4. Натисни «Запустити» та введи дані у prompt.
   Вивід на сторінку й у Console; результат обчислень — також alert.
   В Chrome на Mac консоль: Cmd + Option + J.
5. До lab2/index.html у список лабораторних додай:
   <li><a href="../lab10/index.html">Лабораторна робота №10 — Робота з циклами в JavaScript</a></li>
   Якщо меню в кореневому index.html, використовуй href="lab10/index.html".

Git (відкрий Terminal у корені твого репозиторію, до перенесення файлів):
  git switch main
  git switch -c lab10
Після додавання папки lab10 і редагування меню:
  git add lab10 lab2/index.html
  git commit -m "Add laboratory work 10"
  git switch main
  git merge lab10
  git push origin main
Якщо меню у корені, заміни lab2/index.html на index.html у git add.
Якщо вітка lab10 уже існує, використовуй git switch lab10.
Перевір GitHub Pages і встав фактичне посилання у звіт.
Публікація і push не здійснювалися: потрібен доступ до твого репозиторію.
