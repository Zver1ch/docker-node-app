# Конвертер температуры

Учебное веб-приложение на Node.js (Express) для курсовой работы «Написание простого Dockerfile для учебного Python- или Node.js-приложения».

## Запуск в Docker

```bash
docker build -t temperature-converter:1.0 .
docker run -d --name converter -p 3000:3000 temperature-converter:1.0
```

Страница сервиса: http://localhost:3000/

Приветствие задаётся переменной окружения:

```bash
docker run -d --name converter2 -p 3001:3000 -e APP_GREETING="Здравствуйте!" temperature-converter:1.0
```

## Адреса

| Адрес | Назначение |
|---|---|
| `/` | Страница с формой |
| `/api/info` | Приветствие, имя узла, версия Node.js |
| `/api/convert?value=100&from=c&to=f` | Пересчёт температуры (шкалы `c`, `f`, `k`) |
| `/health` | Проверка работоспособности |

## Локальный запуск без Docker

Нужен Node.js 24 или новее.

```bash
npm ci
npm test
npm start
```

## Переменные окружения

| Переменная | По умолчанию | Назначение |
|---|---|---|
| `PORT` | `3000` | Порт сервера |
| `APP_GREETING` | `Привет из Node.js!` (в образе: `Привет из Docker-контейнера!`) | Текст приветствия |
