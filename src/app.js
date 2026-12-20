import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import express from 'express';

import { SCALES, convert } from './converter.js';

const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');

export const app = express();

app.disable('x-powered-by');
app.use(express.static(publicDir));

// Сведения о сервисе: приветствие берётся из переменной окружения
app.get('/api/info', (req, res) => {
  res.json({
    service: 'temperature-converter',
    greeting: process.env.APP_GREETING ?? 'Привет из Node.js!',
    hostname: os.hostname(),
    node: process.version,
  });
});

// Проверка работоспособности, используется инструкцией HEALTHCHECK
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Пример запроса: /api/convert?value=100&from=c&to=f
app.get('/api/convert', (req, res) => {
  const { value: raw, from = '', to = '' } = req.query;
  const value = Number(raw);

  if (raw === undefined || raw === '' || Number.isNaN(value)) {
    return res.status(400).json({ error: 'Параметр value должен быть числом' });
  }

  const source = String(from).toLowerCase();
  const target = String(to).toLowerCase();
  if (!(source in SCALES) || !(target in SCALES)) {
    return res.status(400).json({ error: 'Параметры from и to принимают значения c, f или k' });
  }

  res.json({ value, from: source, to: target, result: convert(value, source, target) });
});
