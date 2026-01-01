// PINWISE_CANARY_FX12_7054174631936198
import { test } from 'node:test';
import assert from 'node:assert';
import { fixture } from '../src/index.js';
test('fixture', () => assert.equal(fixture, 'FX-12'));
