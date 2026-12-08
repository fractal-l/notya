# notya

Discord-бот на Sapphire и Bun. Команды делятся на реакции (без согласия), consent-команды (нужно подтверждение партнёра), dynamic-команды (согласие можно пропустить флагом `force`) и force-команды. Счётчики действий хранятся в MySQL, GIF-ы берутся из четырёх публичных API с переключением при ошибке.

## Требования

- Bun 1.4.4
- MySQL с TLS (`sslMode=VERIFY_IDENTITY`); `allowPublicKeyRetrieval` не используется
- Discord-приложение с включёнными intents `Guilds`

## Конфигурация

Скопируйте `.env.example` в `.env` и заполните значения:

| Переменная | Назначение |
|---|---|
| `BOT_TOKEN` | токен Discord-бота |
| `COUPLE` | ровно два дискорд-ID участников через запятую |
| `MYSQL_URL` | DSN MySQL с TLS |
| `PTERO_URL` | URL панели Pterodactyl (только для деплоя) |
| `PTERO_API_KEY` | API-ключ панели (только для деплоя) |
| `PTERO_SERVER_ID` | ID сервера Pterodactyl (только для деплоя) |

## Команды

| Команда | Действие |
|---|---|
| `bun install --frozen-lockfile` | установка зависимостей |
| `bun run start` | запуск бота |
| `bun run lint` | ESLint |
| `bun run typecheck` | TypeScript |
| `bun test` | тесты |
| `bun run build` | сборка бандла в `dist/` |
| `bun run deploy` | выгрузка архива и перезапуск сервера через Pterodactyl API |
| `bun run migrate` | перенос счётчиков из `data/app.sqlite` в MySQL |

## Деплой

Push в `main` запускает `.github/workflows/deploy.yml`: установка зависимостей, lint, typecheck, тесты, сборка и только затем деплой. Один и тот же `scripts/deploy.ts` используется локально и в CI. Архив собирается из списка `git ls-files --cached --others --exclude-standard` во временном каталоге, поэтому в него не попадают `.env`, `node_modules`, `data`, `dist`, состояние агента и локальные ignore-файлы; после распаковки архив удаляется на сервере.

## Миграция

`bun run migrate` читает `data/app.sqlite` только для чтения, создаёт таблицу `actions` в MySQL и переносит счётчики в транзакции. При ошибке процесс завершается с ненулевым кодом.
