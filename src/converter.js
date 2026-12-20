// Перевод температуры между шкалами Цельсия, Фаренгейта и Кельвина

export const SCALES = {
  c: 'Цельсий',
  f: 'Фаренгейт',
  k: 'Кельвин',
};

function toCelsius(value, scale) {
  if (scale === 'f') return ((value - 32) * 5) / 9;
  if (scale === 'k') return value - 273.15;
  return value;
}

function fromCelsius(value, scale) {
  if (scale === 'f') return (value * 9) / 5 + 32;
  if (scale === 'k') return value + 273.15;
  return value;
}

/**
 * Переводит значение температуры из одной шкалы в другую.
 * Результат округляется до двух знаков после запятой.
 */
export function convert(value, from, to) {
  if (!(from in SCALES) || !(to in SCALES)) {
    throw new RangeError('Неизвестная шкала температуры');
  }
  const result = fromCelsius(toCelsius(value, from), to);
  return Math.round(result * 100) / 100;
}
