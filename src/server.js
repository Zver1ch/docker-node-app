import { app } from './app.js';

const port = Number(process.env.PORT ?? 3000);

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`Сервер запущен на порту ${port}`);
});

// Процесс с PID 1 в контейнере не получает обработчиков сигналов по умолчанию,
// поэтому завершение по docker stop описывается явно
for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => {
    console.log(`Получен сигнал ${signal}, сервер останавливается`);
    server.close(() => process.exit(0));
  });
}
