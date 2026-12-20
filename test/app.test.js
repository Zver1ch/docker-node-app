import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';

import { app } from '../src/app.js';
import { convert } from '../src/converter.js';

describe('convert', () => {
  test('Цельсий в Фаренгейт', () => {
    assert.equal(convert(100, 'c', 'f'), 212);
  });

  test('Фаренгейт в Цельсий', () => {
    assert.equal(convert(32, 'f', 'c'), 0);
  });

  test('Цельсий в Кельвин', () => {
    assert.equal(convert(0, 'c', 'k'), 273.15);
  });

  test('одинаковые шкалы не меняют значение', () => {
    assert.equal(convert(36.6, 'c', 'c'), 36.6);
  });

  test('неизвестная шкала вызывает ошибку', () => {
    assert.throws(() => convert(1, 'c', 'x'), RangeError);
  });
});

describe('HTTP-интерфейс', () => {
  let server;
  let base;

  before(async () => {
    server = app.listen(0, '127.0.0.1');
    await new Promise((resolve) => server.once('listening', resolve));
    base = `http://127.0.0.1:${server.address().port}`;
  });

  after(() => server.close());

  test('главная страница отдаётся как HTML', async () => {
    const response = await fetch(`${base}/`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /text\/html/);
  });

  test('/health сообщает о готовности', async () => {
    const response = await fetch(`${base}/health`);
    assert.deepEqual(await response.json(), { status: 'ok' });
  });

  test('/api/info возвращает приветствие из переменной окружения', async () => {
    process.env.APP_GREETING = 'Тест';
    const body = await (await fetch(`${base}/api/info`)).json();
    delete process.env.APP_GREETING;
    assert.equal(body.service, 'temperature-converter');
    assert.equal(body.greeting, 'Тест');
  });

  test('/api/convert переводит значение', async () => {
    const response = await fetch(`${base}/api/convert?value=100&from=c&to=f`);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).result, 212);
  });

  test('нечисловое значение отклоняется', async () => {
    const response = await fetch(`${base}/api/convert?value=abc&from=c&to=f`);
    assert.equal(response.status, 400);
  });

  test('неизвестная шкала отклоняется', async () => {
    const response = await fetch(`${base}/api/convert?value=1&from=c&to=x`);
    assert.equal(response.status, 400);
  });
});
