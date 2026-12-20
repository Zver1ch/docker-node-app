# Базовый образ: официальный Node.js в облегчённом варианте
FROM node:26.15.0-slim

# Режим работы, порт и параметр приложения по умолчанию
ENV NODE_ENV=production \
    PORT=3000 \
    APP_GREETING="Привет из Docker-контейнера!"

# Рабочий каталог внутри образа
WORKDIR /app

# Сначала копируются только файлы со списком зависимостей,
# чтобы слой с установленными пакетами кэшировался
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Затем копируется исходный код приложения
COPY src/ ./src/
COPY public/ ./public/

# Приложение запускается от имени непривилегированного пользователя,
# который уже создан в базовом образе
USER node

# Порт, который слушает приложение
EXPOSE 3000

# Периодическая проверка работоспособности контейнера
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD ["node", "src/healthcheck.js"]

# Команда запуска приложения
CMD ["node", "src/server.js"]
