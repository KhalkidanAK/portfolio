import test from 'node:test';
import assert from 'node:assert/strict';
import { appendContactMessage, setMessageStatus, removeMessage, importPortfolioJSON, exportPortfolioJSON, sanitizeUrl } from './storage';
import { INITIAL_PORTFOLIO_DATA } from '../data/initialData';

test('appendContactMessage prepends new message and sets default flags', () => {
  const initial = { ...INITIAL_PORTFOLIO_DATA, messages: [] };
  const { updatedData, newMessage } = appendContactMessage(initial, {
    name: 'Abebe Bikila',
    email: 'abebe@example.com',
    subject: 'Collaboration',
    message: 'Hello Kalkidan, let us collaborate on an open source project.',
  });

  assert.equal(updatedData.messages.length, 1);
  assert.equal(updatedData.messages[0].name, 'Abebe Bikila');
  assert.equal(updatedData.messages[0].read, false);
  assert.equal(updatedData.messages[0].replied, false);
  assert.ok(newMessage.id.startsWith('msg-'));
});

test('setMessageStatus updates read and replied status', () => {
  const dummyMsg = {
    id: 'test-1',
    name: 'Test Sender',
    email: 'test@example.com',
    subject: 'Test Subject',
    message: 'Hello',
    timestamp: new Date().toISOString(),
    read: false,
    replied: false,
  };
  const data = { ...INITIAL_PORTFOLIO_DATA, messages: [dummyMsg] };
  const updated = setMessageStatus(data, 'test-1', { read: true, replied: true });

  assert.equal(updated.messages[0].read, true);
  assert.equal(updated.messages[0].replied, true);
});

test('removeMessage deletes target message', () => {
  const dummyMsg = {
    id: 'test-to-delete',
    name: 'Test',
    email: 'test@example.com',
    subject: 'Del',
    message: 'Bye',
    timestamp: new Date().toISOString(),
    read: false,
  };
  const data = { ...INITIAL_PORTFOLIO_DATA, messages: [dummyMsg] };
  const updated = removeMessage(data, 'test-to-delete');
  assert.equal(updated.messages.length, 0);
});

test('export and import JSON cycle preserves data', () => {
  const exported = exportPortfolioJSON(INITIAL_PORTFOLIO_DATA);
  const result = importPortfolioJSON(exported);
  assert.equal(result.success, true);
  assert.equal(result.data?.profile.name, 'Khalkidan');
  assert.equal(result.data?.projects.length, INITIAL_PORTFOLIO_DATA.projects.length);
});

test('exportPortfolioJSON omits plaintext adminPasscode by default', () => {
  const exported = exportPortfolioJSON(INITIAL_PORTFOLIO_DATA);
  const parsed = JSON.parse(exported);
  assert.equal(parsed.adminPasscode, undefined);
});

test('sanitizeUrl allows safe schemes and blocks javascript/data URLs', () => {
  assert.equal(sanitizeUrl('https://github.com/KhalkidanAK'), 'https://github.com/KhalkidanAK');
  assert.equal(sanitizeUrl('/profile.jpg'), '/profile.jpg');
  assert.equal(sanitizeUrl('mailto:test@example.com'), 'mailto:test@example.com');
  assert.equal(sanitizeUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeUrl('data:text/html,<script>alert(1)</script>'), '');
  assert.equal(sanitizeUrl('//evil.example.com'), '');
});

test('importPortfolioJSON rejects invalid formats', () => {
  const result = importPortfolioJSON('invalid json string');
  assert.equal(result.success, false);
  assert.ok(result.error);
});
