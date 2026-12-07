import { test } from 'node:test';
import assert from 'node:assert/strict';
import { acceptsNetlifyContacts } from '../src/lib/contactSubmission';

test('the configured Netlify website can receive contacts', () => {
  assert.equal(acceptsNetlifyContacts('mountcalvary.netlify.app'), true);
});

test('preview and non-Netlify pages must not claim accepted contacts', () => {
  for (const hostname of ['localhost', 'mountcalvary.lovable.app', 'cogicmontecalvario.com.br', 'mountcalvary.netlify.app.example.com']) {
    assert.equal(acceptsNetlifyContacts(hostname), false);
  }
});