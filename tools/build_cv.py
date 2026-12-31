#!/usr/bin/env python3
# /// script
# requires-python = ">=3.10"
# dependencies = ["reportlab==4.4.9", "fonttools>=4.50,<5"]
# ///
"""Generate the Russian one-page CV with the same fonts as the website."""

from io import BytesIO
from pathlib import Path

from fontTools.ttLib import TTFont as WebFont
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://trydov1k.github.io/Resume/"
ME = "https://github.com/trydov1k/"
TEAM = "https://github.com/Code-Brew-Git-Hub/"
WIDTH, HEIGHT = A4
LEFT, RIGHT = 38, WIDTH - 38
INK, BODY, GREEN, MUTED = "#111c18", "#263731", "#007642", "#53665f"

PROFILE = (
    "Открыт к предложениям по C# и .NET. Веду команду Code&Brew на проектном практикуме "
    "УрФУ. Готов изучать Go и развиваться в DevOps или системном администрировании."
)
SKILLS = [
    ("Разработка", "C#, .NET, ASP.NET Core, REST API, EF Core, Blazor, Python, FastAPI"),
    ("Инфраструктура", "PostgreSQL, SQL, Git, GitHub Actions, Docker Compose, OpenBSD"),
    ("Тестирование", "NUnit, xUnit, FluentAssertions, Playwright, BenchmarkDotNet"),
]

# The title opens the project on the site. The right-hand link goes to GitHub.
PROJECTS = [
    (
        "k-alert", "K.Alert", "Тимлид и backend-разработчик · Проект для СКБ Контур",
        "C# · ASP.NET Core · PostgreSQL · EF Core · NUnit",
        "Реализовал планировщик напоминаний в Telegram. Он сохраняет срабатывание и задания "
        "на доставку в одной транзакции. На PostgreSQL 17 проверил откат при сбое и параллельную "
        "выдачу заданий. Все 930 модульных тестов проекта прошли.",
        "Мой PR #25", TEAM + "K.Alert/pull/25",
    ),
    (
        "fintracker", "FinTracker", "Тимлид и backend-разработчик · Code&Brew",
        "C# · ASP.NET Core · PostgreSQL · JWT · Docker Compose",
        "Разработал API для учёта расходов по категориям и тегам. На летней практике добавил "
        "регистрацию и вход в аккаунт, связал операции с пользователем. Подготовил скрипты "
        "для локального запуска на Windows.",
        "Релиз v2.0.0", TEAM + "FinTracker/releases/tag/v2.0.0",
    ),
    (
        "dns-switcher", "DnsSwitcher", "Автор и разработчик",
        "C# · .NET 10 · Avalonia · WinForms · GitHub Actions",
        "Написал утилиту для сравнения DNS-серверов по задержке и доступности сайтов. "
        "Вынес логику в общую библиотеку для графических и консольных версий под Windows и Linux.",
        "Сборки", ME + "DnsSwitcher/releases/latest",
    ),
    (
        "openbsd-deploy", "OpenBSD Deploy", "Автор и разработчик",
        "Python · OpenBSD · httpd · cron · GitHub Releases",
        "Автоматизировал обновление сервисов .NET и сайтов. Утилита сверяет SHA-256 архива, "
        "проверяет запуск и при сбое пытается вернуть предыдущую версию.",
        "GitHub", ME + "OpenBsdDeploy",
    ),
    (
        "brs-calculator", "BRS Calculator", "Автор и fullstack-разработчик",
        "C# · Blazor · ASP.NET Core · EF Core · Playwright",
        "Разработал калькулятор баллов с учётом весов работ. Отделил прогноз оценки от "
        "фактических баллов и проверил сброс прогноза в Playwright. Пока поддерживается УрФУ.",
        "Пример расчёта", ME + "BrsCalculator/blob/main/README.ru.md",
    ),
    (
        "enigma", "EnigmaHack", "Backend-разработчик · Хакатон, кейс «Мотив»",
        "Python · FastAPI · GigaChat · HTTPX · pytest",
        "Связал чат с учебным стендом оператора. Реализовал хранение контекста в сессии, "
        "чтобы абонент мог продолжить выбранную тему без повторного вызова языковой модели.",
        "Мой PR #28", TEAM + "enigma-motiv-assistant/pull/28",
    ),
]


def register_fonts():
    for alias, file in [
        ("Inter", "Inter_400Regular"),
        ("Bold", "Inter_700Bold"),
        ("Manrope", "Manrope_700Bold"),
    ]:
        font = WebFont(ROOT / "assets" / "fonts" / (file + ".woff"))
        font.flavor = None
        data = BytesIO()
        font.save(data)
        data.seek(0)
        pdfmetrics.registerFont(TTFont(alias, data))


def build():
    register_fonts()
    pdf = Canvas(str(ROOT / "Dmitry-Maksim-CV.pdf"), pagesize=A4)
    pdf.setTitle("Дмитрий Максим | Backend-разработчик на C# и .NET")
    pdf.setAuthor("Дмитрий Максим")
    pdf.setCreator("trydov1k/Resume")
    pdf.setSubject("Бэкенд на C# и .NET, командные проекты и инструменты для OpenBSD")

    def text(x, y, value, face="Inter", size=10.4, color=BODY, url=None, right=False):
        length = pdfmetrics.stringWidth(value, face, size)
        if right:
            x -= length
        if x < LEFT - .1 or x + length > RIGHT + .1 or y > HEIGHT - 25:
            raise ValueError(f"Text outside margins: {value}")
        pdf.setFillColor(HexColor(color))
        pdf.setFont(face, size)
        pdf.drawString(x, HEIGHT - y, value)
        if url:
            pdf.linkURL(url, (x, HEIGHT - y - 3, x + length, HEIGHT - y + size))
        return x if right else x + length

    def rule(x, y, end=RIGHT):
        pdf.setStrokeColor(HexColor("#d0e2d9"))
        pdf.setLineWidth(.65)
        pdf.line(x, HEIGHT - y, end, HEIGHT - y)

    def heading(y, title, end=RIGHT):
        rule(text(LEFT, y, title, "Manrope", 15.4, INK) + 13, y - 4, end)

    def paragraph(y, value, size=10.4, leading=14.1):
        for line in simpleSplit(value, "Inter", size, RIGHT - LEFT):
            text(LEFT, y, line, size=size)
            y += leading
        return y

    # Pixel cat from the site header, drawn at print resolution.
    for row, pixels in enumerate((
        "##............##", "####........####", "##.##......##.##",
        "################", "################", "###gg######gg###",
        "###gg######gg###", ".######..######.", "..############..",
    )):
        for column, pixel in enumerate(pixels):
            if pixel != ".":
                pdf.setFillColor(HexColor("#55ef88" if pixel == "g" else INK))
                pdf.rect(LEFT + column * 1.72, HEIGHT - 35 - row * 2, 1.74, 2.02, fill=1, stroke=0)

    text(LEFT + 37, 52, "Дмитрий Максим", "Manrope", 28, INK)
    text(LEFT, 78, "Backend-разработчик · C# / .NET", "Manrope", 15.5, GREEN)
    for y, label, href in [
        (37, "trydov1k.work@mail.ru", "mailto:trydov1k.work@mail.ru"),
        (55, "t.me/trydov1k", "https://t.me/trydov1k"),
        (73, "github.com/trydov1k", ME.rstrip("/")),
    ]:
        text(RIGHT, y, label, "Bold", 10.4, GREEN, href, right=True)
    rule(LEFT, 92)
    y = paragraph(112, PROFILE, 10.7, 15) + 15
    heading(y, "Технические навыки")
    y += 22
    for label, skills in SKILLS:
        text(LEFT, y, label, "Bold", 10.2, INK)
        text(LEFT + 116, y, skills)
        y += 16.7
    y += 13
    link_x = text(RIGHT, y, "trydov1k.github.io/Resume", "Bold", 10.2, GREEN, SITE, right=True)
    heading(y, "Проекты", link_x - 12)
    y += 24
    for key, name, role, stack, body, label, url in PROJECTS:
        title_end = text(LEFT, y, name, "Manrope", 12.5, INK, SITE + "#project/" + key)
        role_end = text(title_end + 6, y, "/  " + role, "Inter", 9.3, MUTED)
        link_start = text(RIGHT, y, label, "Bold", 9.6, GREEN, url, right=True)
        if role_end + 6 > link_start:
            raise ValueError(f"Role too long for {name}")
        text(LEFT, y + 14, stack, "Bold", 9.2, GREEN)
        y = paragraph(y + 30, body) + 12

    y += 3
    heading(y, "Образование")
    for name, course in [
        ("Уральский федеральный университет", "ИРИТ-РТФ · Прикладная информатика, бакалавриат"),
        ("Школа промышленной разработки, Контур", "C#, чистый код, Fluent API и разработка через тесты"),
    ]:
        text(LEFT, y + 20, name, "Bold", 10.4, INK)
        text(LEFT, y + 35, course)
        y += 36
    pdf.save()


if __name__ == "__main__":
    build()
