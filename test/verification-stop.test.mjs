import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../examples/verification-stop.mjs', import.meta.url));

test('opt-in Stop hook checks an idle task once and asks for one follow-up on failure', (t) => {
  const workspace = mkdtempSync(path.join(tmpdir(), 'agy-claudeflow-stop-'));
  t.after(() => rmSync(workspace, { recursive: true, force: true }));
  const logs = path.join(workspace, 'logs');
  mkdirSync(logs);
  const event = {
    terminationReason: 'model_stop',
    fullyIdle: true,
    lastUserInput: '[verify:regression] Fix the test',
    workspacePaths: [workspace],
    transcriptPath: path.join(logs, 'transcript.jsonl')
  };
  const run = (exitCode, overrides = {}) => {
    const result = spawnSync(process.execPath, [
      script, workspace, '-e',
      `require('node:fs').appendFileSync('checks.txt', '${exitCode}'); process.exit(${exitCode});`
    ], { encoding: 'utf8', input: JSON.stringify({ ...event, ...overrides }) });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stderr, '');
    return JSON.parse(result.stdout);
  };

  assert.deepEqual(run(1, { lastUserInput: 'Fix the test' }), { decision: 'allow' });
  assert.deepEqual(run(1, { fullyIdle: false }), { decision: 'allow' });
  assert.deepEqual(run(1, { terminationReason: 'error' }), { decision: 'allow' });
  assert.deepEqual(run(1, { workspacePaths: [logs] }), { decision: 'allow' });
  assert.deepEqual(run(1, { workspacePaths: [workspace, logs] }), { decision: 'allow' });

  const failure = run(1);
  assert.equal(failure.decision, 'continue');
  assert.match(failure.reason, /exit 1/);
  assert.deepEqual(run(1), { decision: 'allow' });
  assert.deepEqual(run(0, { lastUserInput: '[verify:follow-up] Check the fix' }), { decision: 'allow' });
  assert.equal(readFileSync(path.join(workspace, 'checks.txt'), 'utf8'), '10');
});
