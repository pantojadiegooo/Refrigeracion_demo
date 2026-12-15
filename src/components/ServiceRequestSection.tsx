import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { NOVA_AURA_COMPANY, SERVICES_CATALOG } from '../data/novaAuraData';
import {
  buildWhatsAppSummaryUrl,
  createRequestFolio,
  validateServiceRequest,
  type ServiceRequestErrors,
  type ServiceRequestInput,
  type SubmittedServiceRequest,
} from '../utils/serviceForm';

interface ServiceRequestSectionProps {
  preselectedServiceId: string;
  preselectedNote: string;
}

const STORAGE_KEY = 'nova_aura_service_requests_v1';

const SPACE_TYPES: ServiceRequestInput['spaceType'][] = [
  'Residencial',
  'Comercial / Oficina',
  'Industrial / Local',
];

const TIME_SLOTS: ServiceRequestInput['preferredSlot'][] = [
  'Mañana (9:00 - 13:00)',
  'Tarde (13:00 - 18:00)',
  'Atención urgente',
];

const FIELD_CLASS =
  'w-full min-h-12 px-4 py-3 text-base sm:text-sm rounded-xl bg-white border border-[#C5E6FC] text-[#0C4A6E] placeholder:text-[#7BB4D6] focus:border-[#0284C7] focus:outline-none';

function loadSavedRequests(): SubmittedServiceRequest[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ServiceRequestSection({
  preselectedServiceId,
  preselectedNote,
}: ServiceRequestSectionProps) {
  const [formState, setFormState] = useState<ServiceRequestInput>({
    fullName: '',
    phone: '',
    email: '',
    spaceType: 'Residencial',
    serviceId: preselectedServiceId || SERVICES_CATALOG[0].id,
    location: '',
    preferredDate: '',
    preferredSlot: 'Mañana (9:00 - 13:00)',
    details: '',
  });
  const [errors, setErrors] = useState<ServiceRequestErrors>({});
  const [submittedRequests, setSubmittedRequests] = useState<SubmittedServiceRequest[]>(() =>
    typeof window !== 'undefined' ? loadSavedRequests() : []
  );
  const [latestConfirmation, setLatestConfirmation] = useState<SubmittedServiceRequest | null>(
    null
  );

  useEffect(() => {
    if (!preselectedServiceId) return;
    setFormState((prev) => ({
      ...prev,
      serviceId: preselectedServiceId,
      details:
        preselectedNote && !prev.details.trim()
          ? `Interés en proyecto o servicio similar a: ${preselectedNote}.`
          : prev.details,
    }));
    setLatestConfirmation(null);
  }, [preselectedServiceId, preselectedNote]);

  const updateField = <K extends keyof ServiceRequestInput>(
    field: K,
    value: ServiceRequestInput[K]
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateServiceRequest(formState);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const serviceObj =
      SERVICES_CATALOG.find((item) => item.id === formState.serviceId) ?? SERVICES_CATALOG[0];
    const nextSequence = submittedRequests.length + 1;
    const confirmation: SubmittedServiceRequest = {
      ...formState,
      folio: createRequestFolio(new Date(), nextSequence),
      serviceLabel: serviceObj.title,
      submittedAtIso: new Date().toISOString(),
    };

    const updatedList = [confirmation, ...submittedRequests].slice(0, 5);
    setSubmittedRequests(updatedList);
    setLatestConfirmation(confirmation);
    setErrors({});

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
    } catch {
      // Ignore storage quota errors gracefully
    }
  };

  const handleResetForm = () => {
    setLatestConfirmation(null);
    setFormState({
      fullName: '',
      phone: '',
      email: '',
      spaceType: 'Residencial',
      serviceId: preselectedServiceId || SERVICES_CATALOG[0].id,
      location: '',
      preferredDate: '',
      preferredSlot: 'Mañana (9:00 - 13:00)',
      details: '',
    });
    setErrors({});
  };

  return (
    <section
      id="solicitud"
      className="scroll-mt-16 py-14 sm:py-20 lg:py-26 bg-white border-t border-[#E4F4FF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Left Context & Direct Details */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div className="space-y-3 sm:space-y-4">
              <p className="text-xs sm:text-sm font-semibold text-[#0EA5E9]">
                Agenda técnica y cotización
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0C4A6E]">
                Solicita tu servicio con Nova Aura
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#0369A1]">
                Cuéntanos dónde se realizará el servicio y qué equipo necesitas instalar, revisar o
                dar mantenimiento. Te confirmaremos disponibilidad y presupuesto claro antes de
                iniciar cualquier trabajo.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F3FAFF] border border-[#C5E6FC] p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#0EA5E9] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#0C4A6E]">Base operativa</p>
                  <p className="text-sm text-[#0369A1]">{NOVA_AURA_COMPANY.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#0EA5E9] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#0C4A6E]">Horario habitual</p>
                  <p className="text-sm text-[#0369A1]">{NOVA_AURA_COMPANY.schedule}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#0EA5E9] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#0C4A6E]">Atención directa</p>
                  <a
                    href={NOVA_AURA_COMPANY.phoneHref}
                    className="inline-flex items-center min-h-11 font-mono tabular-nums text-sm font-semibold text-[#0284C7] hover:text-[#0C4A6E] underline decoration-[#7DD3FC] underline-offset-4 transition-colors"
                  >
                    {NOVA_AURA_COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {submittedRequests.length > 0 && (
              <div className="rounded-2xl border border-[#D8EEFE] bg-white p-5 space-y-3">
                <p className="text-sm font-semibold text-[#0C4A6E]">
                  Solicitudes registradas en este navegador ({submittedRequests.length})
                </p>
                <ul className="divide-y divide-[#E4F4FF]">
                  {submittedRequests.slice(0, 3).map((item) => (
                    <li
                      key={item.folio}
                      className="py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#0C4A6E] truncate">{item.serviceLabel}</p>
                        <p className="text-[#0369A1] truncate">{item.location}</p>
                      </div>
                      <span className="font-mono tabular-nums font-semibold text-[#0284C7] shrink-0">
                        {item.folio}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#F8FCFF] border border-[#C5E6FC] p-5 sm:p-8 lg:p-10">
              {latestConfirmation ? (
                <div
                  data-testid="request-confirmation"
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                  className="space-y-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#E4F4FF] flex items-center justify-center text-[#0284C7] shrink-0">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#0EA5E9]">
                        Solicitud registrada correctamente
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#0C4A6E]">
                        Folio{' '}
                        <span className="font-mono tabular-nums">{latestConfirmation.folio}</span>
                      </h3>
                      <p className="text-sm text-[#0369A1]">
                        Gracias, {latestConfirmation.fullName}. Hemos guardado los datos de tu
                        solicitud para coordinar tu visita técnica.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E4F4FF] text-sm">
                    <div>
                      <dt className="text-xs font-medium text-[#0369A1]">Servicio solicitado</dt>
                      <dd className="font-semibold text-[#0C4A6E] mt-0.5">
                        {latestConfirmation.serviceLabel}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#0369A1]">Tipo de espacio</dt>
                      <dd className="font-semibold text-[#0C4A6E] mt-0.5">
                        {latestConfirmation.spaceType}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-[#0369A1]">Ubicación del servicio</dt>
                      <dd className="font-semibold text-[#0C4A6E] mt-0.5">
                        {latestConfirmation.location}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#0369A1]">Teléfono de contacto</dt>
                      <dd className="font-mono tabular-nums font-semibold text-[#0C4A6E] mt-0.5">
                        {latestConfirmation.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#0369A1]">Horario preferido</dt>
                      <dd className="font-semibold text-[#0C4A6E] mt-0.5">
                        {latestConfirmation.preferredSlot}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={buildWhatsAppSummaryUrl(latestConfirmation)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="whatsapp-summary-link"
                      className="btn-aura-primary btn-aura-icon-mobile w-full sm:w-auto min-h-12 px-2 sm:pl-6 sm:pr-2 py-2 text-sm whitespace-nowrap group"
                    >
                      <span>Enviar resumen por WhatsApp</span>
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4 text-white" />
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="btn-aura-outline w-full sm:w-auto min-h-12 px-6 py-2.5 text-sm whitespace-nowrap"
                    >
                      Enviar otra solicitud
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="req-fullname"
                        className="block text-sm font-semibold text-[#0C4A6E]"
                      >
                        Nombre completo *
                      </label>
                      <input
                        id="req-fullname"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="Ej. Laura Hernández"
                        value={formState.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'req-fullname-error' : undefined}
                        className={FIELD_CLASS}
                      />
                      {errors.fullName && (
                        <p
                          id="req-fullname-error"
                          role="alert"
                          className="flex items-center gap-1.5 text-xs font-medium text-[#0369A1]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="req-phone"
                        className="block text-sm font-semibold text-[#0C4A6E]"
                      >
                        Teléfono o WhatsApp *
                      </label>
                      <input
                        id="req-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="Ej. 55 1234 5678"
                        value={formState.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'req-phone-error' : undefined}
                        className={FIELD_CLASS}
                      />
                      {errors.phone && (
                        <p
                          id="req-phone-error"
                          role="alert"
                          className="flex items-center gap-1.5 text-xs font-medium text-[#0369A1]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Space Type Selector — >= 44px Buttons */}
                  <div className="space-y-2">
                    <span className="block text-sm font-semibold text-[#0C4A6E]">
                      Tipo de espacio
                    </span>
                    <div
                      role="group"
                      aria-label="Seleccionar tipo de espacio"
                      className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
                    >
                      {SPACE_TYPES.map((type) => {
                        const active = formState.spaceType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => updateField('spaceType', type)}
                            aria-pressed={active}
                            className={`min-h-11 px-4 py-2.5 text-sm font-semibold rounded-full border transition-all whitespace-nowrap cursor-pointer ${
                              active
                                ? 'bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] text-white border-transparent shadow-[0_8px_18px_-10px_rgba(2,132,199,0.6)]'
                                : 'bg-white text-[#0369A1] border-[#CBE9FD] hover:bg-[#F0F9FF] hover:border-[#7DD3FC]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="req-service"
                        className="block text-sm font-semibold text-[#0C4A6E]"
                      >
                        ¿Qué servicio necesitas? *
                      </label>
                      <select
                        id="req-service"
                        name="serviceId"
                        value={formState.serviceId}
                        onChange={(e) => updateField('serviceId', e.target.value)}
                        aria-invalid={Boolean(errors.serviceId)}
                        aria-describedby={errors.serviceId ? 'req-service-error' : undefined}
                        className={FIELD_CLASS}
                      >
                        {SERVICES_CATALOG.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                      {errors.serviceId && (
                        <p
                          id="req-service-error"
                          role="alert"
                          className="flex items-center gap-1.5 text-xs font-medium text-[#0369A1]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                          <span>{errors.serviceId}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="req-email"
                        className="block text-sm font-semibold text-[#0C4A6E]"
                      >
                        Correo electrónico (opcional)
                      </label>
                      <input
                        id="req-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="nombre@correo.com"
                        value={formState.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'req-email-error' : undefined}
                        className={FIELD_CLASS}
                      />
                      {errors.email && (
                        <p
                          id="req-email-error"
                          role="alert"
                          className="flex items-center gap-1.5 text-xs font-medium text-[#0369A1]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="req-location"
                      className="block text-sm font-semibold text-[#0C4A6E]"
                    >
                      ¿Dónde se realizará el servicio? *
                    </label>
                    <input
                      id="req-location"
                      name="location"
                      type="text"
                      placeholder="Alcaldía, colonia, calle y referencias (Ej. Col. Paraje Zacatepec, Iztapalapa)"
                      value={formState.location}
                      onChange={(e) => updateField('location', e.target.value)}
                      aria-invalid={Boolean(errors.location)}
                      aria-describedby={errors.location ? 'req-location-error' : undefined}
                      className={FIELD_CLASS}
                    />
                    {errors.location && (
                      <p
                        id="req-location-error"
                        role="alert"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#0369A1]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                        <span>{errors.location}</span>
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="req-date"
                        className="block text-sm font-semibold text-[#0C4A6E]"
                      >
                        Fecha preferida
                      </label>
                      <input
                        id="req-date"
                        name="preferredDate"
                        type="date"
                        value={formState.preferredDate}
                        onChange={(e) => updateField('preferredDate', e.target.value)}
                        className={FIELD_CLASS}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="req-slot"
                        className="block text-sm font-semibold text-[#0C4A6E]"
                      >
                        Horario preferido
                      </label>
                      <select
                        id="req-slot"
                        name="preferredSlot"
                        value={formState.preferredSlot}
                        onChange={(e) =>
                          updateField(
                            'preferredSlot',
                            e.target.value as ServiceRequestInput['preferredSlot']
                          )
                        }
                        className={FIELD_CLASS}
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="req-details"
                      className="block text-sm font-semibold text-[#0C4A6E]"
                    >
                      Detalles del equipo o servicio *
                    </label>
                    <textarea
                      id="req-details"
                      name="details"
                      rows={4}
                      placeholder="Indica tipo de equipo (minisplit, refrigerador, ductería), marca aproximada o síntomas que presenta..."
                      value={formState.details}
                      onChange={(e) => updateField('details', e.target.value)}
                      aria-invalid={Boolean(errors.details)}
                      aria-describedby={errors.details ? 'req-details-error' : undefined}
                      className="w-full min-h-[120px] px-4 py-3 text-base sm:text-sm rounded-xl bg-white border border-[#C5E6FC] text-[#0C4A6E] placeholder:text-[#7BB4D6] focus:border-[#0284C7] focus:outline-none resize-y"
                    />
                    {errors.details && (
                      <p
                        id="req-details-error"
                        role="alert"
                        className="flex items-center gap-1.5 text-xs font-medium text-[#0369A1]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                        <span>{errors.details}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#0369A1]">
                      Campos con * son obligatorios para coordinar tu visita técnica.
                    </p>
                    <button
                      type="submit"
                      className="btn-aura-primary btn-aura-icon-mobile w-full sm:w-auto min-h-12 px-2 sm:pl-6 sm:pr-2 py-2 text-sm whitespace-nowrap shrink-0 group"
                    >
                      <span>Enviar solicitud de servicio</span>
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors"
                      >
                        <Send className="w-4 h-4 text-white" />
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
