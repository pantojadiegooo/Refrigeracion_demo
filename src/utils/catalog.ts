import type { ProjectCategory, ProjectItem } from '../data/novaAuraData';

export interface ComfortRecommendation {
  temperatureC: number;
  modeLabel: string;
  efficiencyNote: string;
  airflowSpeedSeconds: number;
  suggestedSystem: string;
}

export function filterProjectsByCategory(
  projects: readonly ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'Todos') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function resolveActiveProject(
  projects: readonly ProjectItem[],
  selectedId: string | null,
  category: ProjectCategory
): ProjectItem | null {
  const visible = filterProjectsByCategory(projects, category);
  if (visible.length === 0) {
    return null;
  }
  if (selectedId) {
    const match = visible.find((item) => item.id === selectedId);
    if (match) {
      return match;
    }
  }
  return visible[0];
}

export function computeComfortRecommendation(tempC: number): ComfortRecommendation {
  const clamped = Math.min(26, Math.max(18, Math.round(tempC)));

  if (clamped <= 20) {
    return {
      temperatureC: clamped,
      modeLabel: 'Enfriamiento intenso',
      efficiencyNote: 'Respuesta rápida de compresor Inverter · Ideal para tardes cálidas',
      airflowSpeedSeconds: 6,
      suggestedSystem: 'Inverter Alta Capacidad · 18,000 a 24,000 BTU/h',
    };
  }

  if (clamped <= 23) {
    return {
      temperatureC: clamped,
      modeLabel: 'Confort equilibrado',
      efficiencyNote: 'Balance óptimo entre frescura constante y operación silenciosa',
      airflowSpeedSeconds: 10,
      suggestedSystem: 'Minisplit Inverter Silencioso · 12,000 a 18,000 BTU/h',
    };
  }

  return {
    temperatureC: clamped,
    modeLabel: 'Brisa Eco eficiente',
    efficiencyNote: 'Hasta 32% menos consumo eléctrico manteniendo humedad controlada',
    airflowSpeedSeconds: 14,
    suggestedSystem: 'Climatización Inverter Eco · Mantenimiento semestral',
  };
}
