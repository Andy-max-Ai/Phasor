#!/usr/bin/env node
import { createRelayServer } from './index.js';

const host = process.env.RELAY_HOST || '0.0.0.0';
const rawPort = Number(process.env.RELAY_PORT || process.env.PORT || 8787);
const port = Number.isInteger(rawPort) && rawPort >= 0 && rawPort <= 65535 ? rawPort : 8787;

createRelayServer({ host, port })
  .then((handle) => {
    console.log(`[phasor-relay] Zero-knowledge E2EE relay listening on ${handle.wsUrl}`);
    const shutdown = () => {
      void handle.close().finally(() => process.exit(0));
    };
    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  })
  .catch((err) => {
    console.error('[phasor-relay] Failed to start:', err);
    process.exit(1);
  });
