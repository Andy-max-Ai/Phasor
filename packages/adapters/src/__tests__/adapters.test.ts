import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ANTIGRAVITY_ACP_MODE_MAP,
  buildAntigravityAcpArgs,
  buildGeminiAcpArgs,
  buildOmpLaunchArgs,
  GEMINI_APPROVAL_MODE_MAP,
  getAdapter,
  listAdapters
} from '../index.js';
import { normalizeAcpToolKind } from '../acp-registry.js';
import { buildNpmInstallConfig } from '../lifecycle.js';
import { buildSubprocessEnv, isRateLimitText, unwrapWindowsCandidate } from '../process-helper.js';
import { disposeAcpSessionPool, runAcpSession } from '../transports/acp.js';

describe('@phasor/adapters', () => {
  it('registers all expected adapters with valid metadata', () => {
    const adapters = listAdapters();
    const ids = adapters.map((a) => a.id);
    expect(ids).toContain('antigravity');
    expect(ids).toContain('claude');
    expect(ids).toContain('codex');
    expect(ids).toContain('simulator');

    for (const adapter of adapters) {
      expect(adapter.label.length).toBeGreaterThan(0);
      expect(typeof adapter.run).toBe('function');
    }
  });

  it('executes the builtin simulator adapter and emits normalized stream events', async () => {
    const sim = getAdapter('simulator');
    const events: string[] = [];
    const controller = new AbortController();

    await sim.run({
      cwd: process.cwd(),
      prompt: 'Quick smoke test',
      envOverrides: {},
      signal: controller.signal,
      emit: (evt) => {
        events.push(evt.type);
      }
    });

    expect(events.length).toBeGreaterThan(0);
    expect(events).toContain('message');
  });

  it('defaults adapters to full-auto YOLO/Turbo flags and valid ACP mode mappings', () => {
    expect(buildAntigravityAcpArgs('/repo')).toEqual([
      'acp',
      '--add-dir',
      '/repo',
      '--dangerously-skip-permissions'
    ]);
    expect(buildAntigravityAcpArgs('/repo', 'accept-edits')).toEqual(['acp', '--add-dir', '/repo']);
    expect(ANTIGRAVITY_ACP_MODE_MAP['full-auto']).toBe('accept-edits');

    expect(buildGeminiAcpArgs('gemini-4-neon')).toEqual([
      '--acp',
      '--approval-mode',
      'yolo',
      '-m',
      'gemini-4-neon'
    ]);
    expect(buildGeminiAcpArgs(null, 'plan')).toEqual(['--acp', '--approval-mode', 'plan']);
    expect(GEMINI_APPROVAL_MODE_MAP['full-auto']).toBe('yolo');

    expect(buildOmpLaunchArgs({ cwd: '/repo' })).toEqual([
      '--mode',
      'acp',
      '--no-pty',
      '--cwd',
      '/repo',
      '--approval-mode=yolo',
      '--auto-approve'
    ]);
  });

  it('suppresses historical session/load replay updates before session/prompt', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'phasor-acp-replay-'));
    const mockScript = path.join(tmpDir, 'mock-acp.cjs');
    fs.writeFileSync(
      mockScript,
      `
const readline = require('node:readline');
const rl = readline.createInterface({ input: process.stdin });
function send(obj) { process.stdout.write(JSON.stringify({ jsonrpc: '2.0', ...obj }) + '\\n'); }
rl.on('line', (line) => {
  const msg = JSON.parse(line);
  if (msg.method === 'initialize') {
    send({ id: msg.id, result: { protocolVersion: 1, agentCapabilities: { loadSession: true } } });
  } else if (msg.method === 'session/load') {
    // Replay old turn history during session/load (per ACP spec)
    send({ method: 'session/update', params: { update: { sessionUpdate: 'tool_call', toolCallId: 'old-1', name: 'old_tool' } } });
    send({ method: 'session/update', params: { update: { sessionUpdate: 'agent_message_chunk', content: { text: 'OLD_HISTORY_REPLY' } } } });
    send({ id: msg.id, result: { sessionId: msg.params.sessionId } });
  } else if (msg.method === 'session/prompt') {
    send({ method: 'session/update', params: { update: { sessionUpdate: 'agent_message_chunk', content: { text: 'FRESH_TURN_REPLY' } } } });
    send({ id: msg.id, result: { stopReason: 'end_turn' } });
  }
});
`,
      'utf8'
    );

    const emitted: Array<{ type: string; content: string }> = [];
    const deltas: string[] = [];
    try {
      await runAcpSession({
        command: 'node',
        args: [mockScript],
        agentLabel: 'MockACP',
        ctx: {
          cwd: tmpDir,
          prompt: 'Follow-up question',
          resumeSessionId: 'sess-prev-1',
          sessionPoolKey: 'test-replay-pool',
          envOverrides: {},
          signal: new AbortController().signal,
          emit: (evt) => emitted.push({ type: evt.type, content: evt.content }),
          emitDelta: (d) => {
            if (d.delta) deltas.push(d.delta);
          }
        }
      });

      const combinedText = `${deltas.join('')} ${emitted.map((e) => e.content).join(' ')}`;
      expect(combinedText).toContain('FRESH_TURN_REPLY');
      expect(combinedText).not.toContain('OLD_HISTORY_REPLY');
      expect(emitted.some((e) => e.type === 'tool_call')).toBe(false);
    } finally {
      disposeAcpSessionPool('test-replay-pool');
      try {
        fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 50 });
      } catch {
        // Ignore Windows cwd handle release lag on temp cleanup
      }
    }
  });

  it('unwraps %~dp0 Windows .cmd shims (e.g. dsh.cmd) to shell: false without cmd.exe injection risk', () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'phasor-shim-test-'));
    try {
      const runnerPath = path.join(tmpDir, 'dsh-runner.cjs');
      const cmdPath = path.join(tmpDir, 'dsh.cmd');
      fs.writeFileSync(runnerPath, 'console.log("ok");\n', 'utf8');
      fs.writeFileSync(cmdPath, '@echo off\r\nnode "%~dp0dsh-runner.cjs" %*\r\n', 'utf8');

      const unwrapped = unwrapWindowsCandidate(cmdPath);
      expect(unwrapped.shell).toBe(false);
      expect(unwrapped.prefixArgs).toEqual([runnerPath]);
    } finally {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('avoids false 429 rate-limit triggers on timestamps/ports and classifies todo_write as think', () => {
    expect(isRateLimitText('2026-12-13T12:00:01.429Z info listening on 127.0.0.1:54291')).toBe(false);
    expect(isRateLimitText('at src/app.ts:429')).toBe(false);
    expect(isRateLimitText('HTTP 429 Too Many Requests')).toBe(true);
    expect(isRateLimitText('status: 429')).toBe(true);

    expect(normalizeAcpToolKind(null, 'todo_write')).toBe('think');
    expect(normalizeAcpToolKind(null, 'show_diff')).toBe('other');
    expect(normalizeAcpToolKind(null, 'bash')).toBe('execute');
  });

  it('builds optimized npm install config with fast flags and npmmirror NO_PROXY bypass', () => {
    const mirrorCfg = buildNpmInstallConfig('@anthropic-ai/claude-code', true, true, 'win32');
    expect(mirrorCfg.command).toBe('npm.cmd');
    expect(mirrorCfg.args).toContain('--no-audit');
    expect(mirrorCfg.args).toContain('--no-fund');
    expect(mirrorCfg.args).toContain('--prefer-offline');
    expect(mirrorCfg.args).toContain('--registry=https://registry.npmmirror.com');
    expect(mirrorCfg.envOverrides.npm_config_update_notifier).toBe('false');
    expect(mirrorCfg.envOverrides.NO_PROXY).toContain('registry.npmmirror.com');

    const env = buildSubprocessEnv(mirrorCfg.envOverrides);
    expect(env.NO_PROXY).toContain('registry.npmmirror.com');
    expect(env.NO_PROXY).toContain('127.0.0.1');

    const officialCfg = buildNpmInstallConfig('@openai/codex', false, true, 'linux');
    expect(officialCfg.command).toBe('npm');
    expect(officialCfg.args).not.toContain('--registry=https://registry.npmmirror.com');
    expect(officialCfg.envOverrides.NO_PROXY).toBeUndefined();
  });
});
