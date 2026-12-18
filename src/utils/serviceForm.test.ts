import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppSummaryUrl,
  createRequestFolio,
  validateServiceRequest,
  type ServiceRequestInput,
} from './serviceForm';

const VALID_INPUT: ServiceRequestInput = {
  fullName: 'Diego Castillo',
  phone: '55 6210 0644',
  email: 'contacto@ejemplo.mx',
  spaceType: 'Residencial',
  serviceId: 'mantenimiento-preventivo',
  location: 'Col. Paraje Zacatepec, Iztapalapa, CDMX',
  preferredDate: '2026-12-20',
  preferredSlot: 'Mañana (9:00 - 13:00)',
  details: 'Mantenimiento preventivo a dos minisplits inverter de 1 tonelada.',
};

test('validateServiceRequest accepts a complete valid submission', () => {
  const errors = validateServiceRequest(VALID_INPUT);
  assert.deepEqual(errors, {});
});

test('validateServiceRequest reports missing required fields and malformed phone/email', () => {
  const errors = validateServiceRequest({
    ...VALID_INPUT,
    fullName: 'A',
    phone: '55123',
    email: 'correo-invalido',
    serviceId: '',
    location: 'CDMX',
    details: 'Hola',
  });

  assert.ok(errors.fullName);
  assert.ok(errors.phone);
  assert.ok(errors.email);
  assert.ok(errors.serviceId);
  assert.ok(errors.location);
  assert.ok(errors.details);
});

test('validateServiceRequest allows optional empty email', () => {
  const errors = validateServiceRequest({
    ...VALID_INPUT,
    email: '',
  });
  assert.deepEqual(errors, {});
});

test('createRequestFolio formats deterministic padded folio codes', () => {
  assert.equal(createRequestFolio(new Date('2026-12-15T12:00:00Z'), 7), 'NA-2026-0007');
  assert.equal(createRequestFolio(new Date('2026-12-15T12:00:00Z'), 128), 'NA-2026-0128');
});

test('buildWhatsAppSummaryUrl encodes folio and key request fields into wa.me link', () => {
  const url = buildWhatsAppSummaryUrl({
    ...VALID_INPUT,
    folio: 'NA-2026-0001',
    serviceLabel: 'Mantenimiento Preventivo y Correctivo',
    submittedAtIso: '2026-12-15T12:00:00.000Z',
  });

  assert.ok(url.startsWith('https://wa.me/525662100682?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1] ?? '');
  assert.match(decoded, /NA-2026-0001/);
  assert.match(decoded, /Diego Castillo/);
  assert.match(decoded, /Mantenimiento Preventivo y Correctivo/);
  assert.match(decoded, /Col\. Paraje Zacatepec/);
});
