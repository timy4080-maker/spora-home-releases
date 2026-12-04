# Spora Home

Spora Home позволяет запустить свой сервер переписки в домашней сети и подключить к нему телефоны с Android. Здесь находятся готовые файлы и инструкции.

## Скачать

Текущий выпуск **Spora Home 0.1.0 Preview 1**. Он рассчитан на пробный запуск и проверку связи дома. [Страница выпуска](https://github.com/timy4080-maker/spora-home-releases/releases/tag/v0.1.0-preview.1) · [Все выпуски](https://github.com/timy4080-maker/spora-home-releases/releases)

| Ваше устройство | Какой файл скачать |
|---|---|
| Обычный компьютер на Linux с процессором Intel или AMD | [Сервер для Linux x86‑64](https://github.com/timy4080-maker/spora-home-releases/releases/download/v0.1.0-preview.1/spora-home-linux-amd64.tar.gz) |
| Raspberry Pi с 64‑битной Linux или другой компьютер на ARM64 | [Сервер для Linux ARM64](https://github.com/timy4080-maker/spora-home-releases/releases/download/v0.1.0-preview.1/spora-home-linux-arm64.tar.gz) |
| Телефон с Android | [Spora Home 0.3.2 Preview](https://github.com/timy4080-maker/spora-home-releases/releases/download/v0.1.0-preview.1/spora-home-0.3.2-preview.apk) |

## С чего начать

1. **Запускаете свой сервер.** Распакуйте серверный архив, откройте терминал в папке `spora-home` и выполните `./spora up`. Нужен Linux с Docker Compose. [Пошаговая настройка сервера](docs/server.md)
2. **Вас пригласили.** Установите полученный APK и откройте ссылку от владельца сервера. [Инструкция для Android](docs/android.md)
3. **Уже подключились.** Добавьте собеседника и отправьте первое сообщение. [Как открыть чат](docs/android.md#как-открыть-чат)

В этом выпуске сервер и телефоны работают в одной локальной сети. Ссылка подключает телефон к серверу. Для начала переписки собеседники обмениваются отпечатками и приглашениями. [Если что-то не получается](docs/help.md)

## О репозитории

Доступ к скачиванию в GitHub получают участники закрытого репозитория. Владелец сервера может отправить приглашённому APK обычным файлом вместе с инструкцией для Android.

[Заметки о текущем выпуске](docs/releases/v0.1.0-preview.1.md) · [Как добавить следующий выпуск](docs/publishing.md)
