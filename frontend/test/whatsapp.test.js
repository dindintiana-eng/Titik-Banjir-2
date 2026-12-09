import assert from 'node:assert/strict';
import test from 'node:test';
import { getAdminWhatsAppLink } from '../src/lib/whatsapp.js';

test('creates a WhatsApp link and normalizes Indonesian local phone numbers', () => {
  assert.equal(
    getAdminWhatsAppLink('Halo Admin, mau booking?', '0812-3456-7890'),
    'https://wa.me/6281234567890?text=Halo%20Admin%2C%20mau%20booking%3F'
  );
});

test('does not create a WhatsApp link for an invalid or missing phone number', () => {
  assert.equal(getAdminWhatsAppLink('Halo Admin', '628xxxxxxxxxx'), '');
  assert.equal(getAdminWhatsAppLink('Halo Admin', ''), '');
});
