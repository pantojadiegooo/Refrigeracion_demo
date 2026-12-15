import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS_CATALOG } from '../data/novaAuraData';
import {
  computeComfortRecommendation,
  filterProjectsByCategory,
  resolveActiveProject,
} from './catalog';

test('filterProjectsByCategory returns all items for Todos and narrows specific categories', () => {
  const all = filterProjectsByCategory(PROJECTS_CATALOG, 'Todos');
  assert.equal(all.length, PROJECTS_CATALOG.length);

  const commercial = filterProjectsByCategory(PROJECTS_CATALOG, 'Comercial');
  assert.equal(commercial.length, 2);
  assert.ok(commercial.every((item) => item.category === 'Comercial'));

  const ducteria = filterProjectsByCategory(PROJECTS_CATALOG, 'Ductería');
  assert.equal(ducteria.length, 1);
  assert.equal(ducteria[0].id, 'ducteria-galeria');
});

test('resolveActiveProject preserves valid selection and falls back to first visible project on filter switch', () => {
  const kept = resolveActiveProject(PROJECTS_CATALOG, 'ducteria-galeria', 'Todos');
  assert.equal(kept?.id, 'ducteria-galeria');

  const fallback = resolveActiveProject(PROJECTS_CATALOG, 'residencial-terraza', 'Comercial');
  assert.equal(fallback?.category, 'Comercial');
  assert.equal(fallback?.id, 'comercial-oficinas');
});

test('computeComfortRecommendation clamps temperature bounds and adapts airflow cadence', () => {
  const cold = computeComfortRecommendation(15);
  assert.equal(cold.temperatureC, 18);
  assert.equal(cold.airflowSpeedSeconds, 6);

  const balanced = computeComfortRecommendation(22);
  assert.equal(balanced.temperatureC, 22);
  assert.equal(balanced.modeLabel, 'Confort equilibrado');

  const eco = computeComfortRecommendation(29);
  assert.equal(eco.temperatureC, 26);
  assert.equal(eco.airflowSpeedSeconds, 14);
});
