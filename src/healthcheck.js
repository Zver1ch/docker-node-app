// Проверка для HEALTHCHECK: код возврата 0, если сервис отвечает, иначе 1

const port = process.env.PORT ?? 3000;

try {
  const response = await fetch(`http://127.0.0.1:${port}/health`, {
    signal: AbortSignal.timeout(2000),
  });
  process.exit(response.ok ? 0 : 1);
} catch {
  process.exit(1);
}
