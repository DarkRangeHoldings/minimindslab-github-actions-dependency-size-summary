import { appendFileSync } from 'node:fs';

const payloadText = process.env.INPUT_PAYLOAD;
const outputPath = process.env.GITHUB_OUTPUT;

function fail(message) {
  throw new Error(message);
}

if (typeof payloadText !== 'string') fail('Invalid input');
if (typeof outputPath !== 'string' || outputPath.length === 0) fail('Invalid output');

let payload;
try {
  payload = JSON.parse(payloadText);
} catch {
  fail('Invalid input');
}

if (payload === null || typeof payload !== 'object' || Array.isArray(payload)) fail('Invalid input');
if (!Object.prototype.hasOwnProperty.call(payload, 'values')) fail('Invalid input');

const values = payload.values;
if (!Array.isArray(values) || values.length === 0) fail('Invalid input');

let min = values[0];
let max = values[0];
let sum = 0;

if (typeof min !== 'number' || !Number.isFinite(min)) fail('Invalid input');

for (let i = 0; i < values.length; i += 1) {
  const n = values[i];
  if (typeof n !== 'number' || !Number.isFinite(n)) fail('Invalid input');
  if (n < min) min = n;
  if (n > max) max = n;
  sum += n;
}

const result = {
  count: values.length,
  min,
  max,
  sum,
  mean: sum / values.length
};

appendFileSync(outputPath, `result=${JSON.stringify(result)}\n`);