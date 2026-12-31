<a href="https://trydov1k.github.io/Resume/"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/en-dark.jpg">
  <img src="docs/en-light.jpg" alt="Dmitry Maksim · Backend developer · C# and .NET" width="100%">
</picture></a>

**English** · [Русский](README.ru.md)　 /　 **[Portfolio](https://trydov1k.github.io/Resume/)** · [One-page CV (PDF)](https://trydov1k.github.io/Resume/Dmitry-Maksim-CV.pdf) · [Telegram](https://t.me/trydov1k)

I build APIs with C#, ASP.NET Core and PostgreSQL. At Ural Federal University, I lead [Code&Brew](https://github.com/Code-Brew-Git-Hub) on K.Alert, a team reminder service for SKB Kontur.

**Open to C# and .NET roles.** I’m also learning Go and interested in DevOps and systems administration.

## Selected work

The [portfolio](https://trydov1k.github.io/Resume/#projects) and CV are in Russian. Each project opens at its own URL, with a description of the problem, my contribution and the outcome.

| Project | What I worked on | Explore |
| --- | --- | --- |
| [K.Alert](https://trydov1k.github.io/Resume/#project/k-alert) | Scheduling Telegram reminders, recording delivery jobs in one transaction and testing concurrent workers. | [My PR #25](https://github.com/Code-Brew-Git-Hub/K.Alert/pull/25) |
| [FinTracker](https://trydov1k.github.io/Resume/#project/fintracker) | An expense tracking API with user accounts and a local PostgreSQL database. | [Release 2.0](https://github.com/Code-Brew-Git-Hub/FinTracker/releases/tag/v2.0.0) |
| [DnsSwitcher](https://trydov1k.github.io/Resume/#project/dns-switcher) | Comparing DNS servers by response time and site availability on Windows and Linux. | [Downloads](https://github.com/trydov1k/DnsSwitcher/releases/latest) |
| [OpenBSD Deploy](https://trydov1k.github.io/Resume/#project/openbsd-deploy) | Automated updates from GitHub Releases with health checks and rollback. | [Source](https://github.com/trydov1k/OpenBsdDeploy) |

I’m using [OpenDepler](https://trydov1k.github.io/Resume/#project/open-depler) to learn how processes run on OpenBSD. My [first experiment](https://github.com/trydov1k/OpenDepler/blob/main/docs/experiments.md) explores which files a Go program needs after `chroot`.

## Run locally

Download the repository, extract it and open [index.html](index.html). All fonts and illustrations are local. No build step or package manager is required. Serve the directory over localhost or HTTPS to try copying a project link.

## How the site works

- [projects.js](projects.js) holds the project cards. The first six appear on load. The `id` forms the permanent link, such as [#project/fintracker](https://trydov1k.github.io/Resume/#project/fintracker).
- [app.js](app.js) handles filters, keyboard navigation, dialogs and theme selection. [styles.css](styles.css) defines both themes and the responsive layout.
- [tools/build_cv.py](tools/build_cv.py) generates the [PDF](Dmitry-Maksim-CV.pdf) using the site fonts. To rebuild it, run `uv run tools/build_cv.py` from the repository root. This is separate from running the site.
- GitHub Pages serves the root of `main` at [trydov1k.github.io/Resume](https://trydov1k.github.io/Resume/). The [OpenBSD deployment guide](deploy/README.md) covers the separate release-based setup.

Inter and Manrope are distributed under the SIL Open Font License. See the [Inter](assets/fonts/inter-license.txt) and [Manrope](assets/fonts/manrope-license.txt) licenses.
