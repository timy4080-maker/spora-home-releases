# Spora Home

Spora Home позволяет запустить свой сервер переписки в домашней сети и подключить к нему телефоны с Android. Здесь находятся готовые файлы и инструкции.

## Скачать

**Android · [Spora Home 0.5.1 Preview](https://github.com/timy4080-maker/spora-home-releases/releases/tag/v0.5.1-preview)** · [Скачать APK](https://github.com/timy4080-maker/spora-home-releases/releases/download/v0.5.1-preview/spora-home-0.5.1-preview.apk) · [Список изменений](docs/releases/v0.5.1-preview.md)

**Сервер для локальной сети · [0.1.0 Preview 1](https://github.com/timy4080-maker/spora-home-releases/releases/tag/v0.1.0-preview.1)** · [Все выпуски](https://github.com/timy4080-maker/spora-home-releases/releases)

| Ваше устройство | Какой файл скачать |
|---|---|
| Обычный компьютер на Linux с процессором Intel или AMD | [Сервер для Linux x86‑64](https://github.com/timy4080-maker/spora-home-releases/releases/download/v0.1.0-preview.1/spora-home-linux-amd64.tar.gz) |
| Raspberry Pi с 64‑битной Linux или другой компьютер на ARM64 | [Сервер для Linux ARM64](https://github.com/timy4080-maker/spora-home-releases/releases/download/v0.1.0-preview.1/spora-home-linux-arm64.tar.gz) |
| Телефон с Android | [Spora Home 0.5.1 Preview](https://github.com/timy4080-maker/spora-home-releases/releases/download/v0.5.1-preview/spora-home-0.5.1-preview.apk) |

[Подключить новый телефон по одной ссылке](docs/android.md#подключение-по-одной-ссылке) · [Добавить контакт по персональной ссылке](docs/android.md#персональная-ссылка-для-знакомства-на-расстоянии) · [Как установить или изменить аватарку](docs/android.md#как-установить-аватарку)

## С чего начать

1. **Запускаете свой сервер.** Распакуйте серверный архив, откройте терминал в папке `spora-home` и выполните `./spora up`. Нужен Linux с Docker Compose. [Пошаговая настройка сервера](docs/server.md)
2. **Вас пригласили.** Установите полученный APK и откройте ссылку от владельца сервера. [Инструкция для Android](docs/android.md)
3. **Уже подключились.** Добавьте собеседника и отправьте первое сообщение. [Как открыть чат](docs/android.md#как-открыть-чат)

Для серверных архивов из таблицы телефоны и сервер должны находиться в одной локальной сети. Для тестового сервера с доступом через интернет можно использовать мобильную сеть. Ссылка подключает телефон к серверу. Чтобы начать переписку, откройте «Новый контакт». На тестовом сервере можно отсканировать QR-код собеседника. Для локального сервера используйте обмен отпечатками и ссылками. [Если что-то не получается](docs/help.md)

## О репозитории

Доступ к скачиванию в GitHub получают участники закрытого репозитория. Владелец сервера может отправить приглашённому APK обычным файлом вместе с инструкцией для Android.

[Заметки о серверном выпуске](docs/releases/v0.1.0-preview.1.md) · [Как добавить следующий выпуск](docs/publishing.md)
