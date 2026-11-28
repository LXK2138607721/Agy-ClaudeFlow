import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, realpathSync, writeFileSync } from 'node:fs';
import path from 'node:path';

function verificationDecision(event, workspacePath, checkArgs) {
  const allow = { decision: 'allow' };
  const prompt = typeof event?.lastUserInput === 'string' ? event.lastUserInput.trimStart() : '';
  const taskId = /^\[verify:([a-z0-9_-]{1,64})\](?:\s|$)/i.exec(prompt)?.[1];
  if (!taskId || event.terminationReason !== 'model_stop' || event.fullyIdle !== true) return allow;
  if (!workspacePath || !path.isAbsolute(workspacePath) || !checkArgs.length) return allow;
  if (!Array.isArray(event.workspacePaths) || event.workspacePaths.length !== 1) return allow;
  if (typeof event.transcriptPath !== 'string' || !path.isAbsolute(event.transcriptPath)) return allow;

  const workspace = realpathSync(workspacePath);
  if (workspace !== realpathSync(event.workspacePaths[0])) return allow;

  // Claim the task before starting the check so parallel or repeated stops cannot re-enter it.
  const key = createHash('sha256').update(JSON.stringify([workspace, taskId])).digest('hex');
  const receipt = path.join(path.dirname(event.transcriptPath), `agy-claudeflow-verify-${key}`);
  try {
    writeFileSync(receipt, '', { flag: 'wx' });
  } catch (error) {
    if (error.code === 'EEXIST') return allow;
    throw error;
  }

  const result = spawnSync(process.execPath, checkArgs, {
    cwd: workspace,
    stdio: 'ignore',
    windowsHide: true,
    timeout: 45_000
  });
  if (result.status === 0) return allow;

  const outcome = result.status === null ? result.error?.code || result.signal || 'could not run' : `exit ${result.status}`;
  return {
    decision: 'continue',
    reason: `The configured workspace verification did not pass (${outcome}). Run Node once from the workspace with these arguments: ${JSON.stringify(checkArgs)}. Address any in-scope issue and report the actual result in the Walkthrough or final reply, including failures or blockers.`
  };
}

try {
  const [workspacePath, ...checkArgs] = process.argv.slice(2);
  const event = JSON.parse(readFileSync(0, 'utf8'));
  console.log(JSON.stringify(verificationDecision(event, workspacePath, checkArgs)));
} catch (error) {
  console.error(`Agy-ClaudeFlow verification hook: ${error.message}`);
  console.log(JSON.stringify({ decision: 'allow' }));
}
