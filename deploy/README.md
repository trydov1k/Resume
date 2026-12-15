# Резюме на OpenBSD

Установите версию OpenBsdDeploy с поддержкой static. После добавления workflow в main опубликуйте стабильный релиз с новым тегом вида v1.0.0. Проверьте наличие resume.tar.gz и resume.tar.gz.sha256.

В каталоге репозитория Resume выполните

    doas install -m 644 deploy/resume.conf /etc/httpd-resume.conf

Добавьте один раз в /etc/httpd.conf на верхнем уровне

    include "/etc/httpd-resume.conf"

Если в конфигурации ещё нет таблицы MIME, добавьте также

    types { include "/usr/share/misc/mime.types" }

Используется стандартный chroot /var/www. Убедитесь, что 5002 свободен. При смене порта исправьте и профиль, и конфигурацию httpd.

    doas httpd -n
    doas rcctl enable httpd
    if doas rcctl check httpd; then doas rcctl reload httpd; else doas rcctl start httpd; fi
    doas deploy install deploy/services/resume.json
    doas deploy status resume
    ftp -o /dev/null http://127.0.0.1:5002/

Продолжайте только при успешной проверке конфигурации. При установке введите токен с доступом Contents read к trydov1k/Resume. Для доступа извне направьте нужный домен через HTTPS-прокси на 127.0.0.1:5002. Следующие стабильные релизы подхватит cron.
