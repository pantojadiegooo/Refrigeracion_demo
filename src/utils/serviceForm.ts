import { NOVA_AURA_COMPANY } from '../data/novaAuraData';

export interface ServiceRequestInput {
  fullName: string;
  phone: string;
  email: string;
  spaceType: 'Residencial' | 'Comercial / Oficina' | 'Industrial / Local';
  serviceId: string;
  location: string;
  preferredDate: string;
  preferredSlot: 'Mañana (9:00 - 13:00)' | 'Tarde (13:00 - 18:00)' | 'Atención urgente';
  details: string;
}

export interface SubmittedServiceRequest extends ServiceRequestInput {
  folio: string;
  serviceLabel: string;
  submittedAtIso: string;
}

export type ServiceRequestErrors = Partial<Record<keyof ServiceRequestInput, string>>;

export function normalizeDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function validateServiceRequest(input: ServiceRequestInput): ServiceRequestErrors {
  const errors: ServiceRequestErrors = {};

  if (input.fullName.trim().length < 3) {
    errors.fullName = 'Ingresa tu nombre completo (mínimo 3 caracteres).';
  }

  const phoneDigits = normalizeDigits(input.phone);
  if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    errors.phone = 'Ingresa un teléfono o WhatsApp válido de 10 dígitos.';
  }

  const trimmedEmail = input.email.trim();
  if (trimmedEmail.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Ingresa un correo electrónico con formato válido.';
  }

  if (!input.serviceId.trim()) {
    errors.serviceId = 'Selecciona el tipo de servicio que necesitas.';
  }

  if (input.location.trim().length < 6) {
    errors.location = 'Indica la alcaldía, colonia o dirección donde se realizará el servicio.';
  }

  if (input.details.trim().length < 8) {
    errors.details = 'Describe brevemente el equipo, capacidad o falla a revisar.';
  }

  return errors;
}

export function createRequestFolio(date: Date, sequence: number): string {
  const year = date.getFullYear();
  const padded = String(Math.max(1, Math.floor(sequence))).padStart(4, '0');
  return `NA-${year}-${padded}`;
}

export function buildWhatsAppSummaryUrl(
  request: SubmittedServiceRequest,
  whatsappPhoneDigits: string = NOVA_AURA_COMPANY.phoneDigits
): string {
  const lines = [
    `Hola Nova Aura, registré mi solicitud con folio ${request.folio}.`,
    `• Nombre: ${request.fullName.trim()}`,
    `• Teléfono: ${request.phone.trim()}`,
    `• Servicio: ${request.serviceLabel}`,
    `• Tipo de espacio: ${request.spaceType}`,
    `• Ubicación: ${request.location.trim()}`,
    request.preferredDate ? `• Fecha preferida: ${request.preferredDate}` : null,
    `• Horario preferido: ${request.preferredSlot}`,
    `• Detalles: ${request.details.trim()}`,
  ].filter((line): line is string => Boolean(line));

  const phone = normalizeDigits(whatsappPhoneDigits) || NOVA_AURA_COMPANY.phoneDigits;
  return `https://wa.me/${phone}?text=${encodeURIComponent(lines.join('\n'))}`;
}
