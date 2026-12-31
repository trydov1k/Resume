<a href="https://trydov1k.github.io/Resume/"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/ru-dark.jpg">
  <img src="docs/ru-light.jpg" alt="Дмитрий Максим · Backend-разработчик · C# и .NET" width="100%">
</picture></a>

[English](README.md) · **Русский**　 /　 **[Портфолио](https://trydov1k.github.io/Resume/)** · [Резюме на одной странице (PDF)](https://trydov1k.github.io/Resume/Dmitry-Maksim-CV.pdf) · [Telegram](https://t.me/trydov1k)

Пишу API на C# и ASP.NET Core, работаю с PostgreSQL. Учусь в УрФУ и веду команду [Code&Brew](https://github.com/Code-Brew-Git-Hub) в проекте K.Alert. Мы разрабатываем сервис командных напоминаний для СКБ Контур.

**Открыт к предложениям по C# и .NET.** Изучаю Go, интересуюсь DevOps и системным администрированием.

## Избранные проекты

В [каталоге](https://trydov1k.github.io/Resume/#projects) можно выбрать личные и командные проекты, хакатоны или учебные работы. У каждой карточки есть прямая ссылка, описание задачи, моего вклада и результата.

| Проект | Над чем я работал | Подробнее |
| --- | --- | --- |
| [K.Alert](https://trydov1k.github.io/Resume/#project/k-alert) | Планировщик напоминаний в Telegram, запись заданий в одной транзакции и проверка параллельной обработки. | [Мой PR №25](https://github.com/Code-Brew-Git-Hub/K.Alert/pull/25) |
| [FinTracker](https://trydov1k.github.io/Resume/#project/fintracker) | API для учёта расходов, регистрация и вход в аккаунт, локальная база PostgreSQL. | [Релиз 2.0](https://github.com/Code-Brew-Git-Hub/FinTracker/releases/tag/v2.0.0) |
| [DnsSwitcher](https://trydov1k.github.io/Resume/#project/dns-switcher) | Сравнение DNS-серверов по задержке и доступности сайтов на Windows и Linux. | [Сборки](https://github.com/trydov1k/DnsSwitcher/releases/latest) |
| [OpenBSD Deploy](https://trydov1k.github.io/Resume/#project/openbsd-deploy) | Обновление приложений из GitHub Releases, проверка запуска и откат при сбое. | [Код](https://github.com/trydov1k/OpenBsdDeploy) |

В [OpenDepler](https://trydov1k.github.io/Resume/#project/open-depler) разбираюсь, как запускаются процессы в OpenBSD. В [первом эксперименте](https://github.com/trydov1k/OpenDepler/blob/main/docs/experiments.md) проверил, какие файлы нужны программе на Go после `chroot`.

## Локальный запуск

Скачайте архив репозитория, распакуйте его и откройте [index.html](index.html). Шрифты и иллюстрации уже в комплекте. Сборка и установка пакетов не требуются. Копирование ссылки на проект можно проверить при запуске через localhost или HTTPS.

## Как устроен сайт

- [projects.js](projects.js) содержит карточки проектов. Сразу видны первые шесть. Поле `id` задаёт постоянную ссылку, например [#project/fintracker](https://trydov1k.github.io/Resume/#project/fintracker).
- [app.js](app.js) отвечает за фильтры, навигацию с клавиатуры, окна проектов и выбор темы. В [styles.css](styles.css) заданы обе палитры и адаптивная вёрстка.
- [tools/build_cv.py](tools/build_cv.py) собирает [PDF](Dmitry-Maksim-CV.pdf) со шрифтами сайта. Чтобы его обновить, выполните `uv run tools/build_cv.py` из корня репозитория. Для просмотра сайта этот шаг не нужен.
- GitHub Pages публикует корень ветки `main` по адресу [trydov1k.github.io/Resume](https://trydov1k.github.io/Resume/). Для установки из релизов есть [отдельная инструкция по OpenBSD](deploy/README.md).

Шрифты [Inter](assets/fonts/inter-license.txt) и [Manrope](assets/fonts/manrope-license.txt) распространяются на условиях SIL Open Font License.
