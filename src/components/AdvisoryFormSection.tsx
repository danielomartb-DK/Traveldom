"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  Clock,
  AlertCircle,
  ShieldCheck,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import { WhatsAppIcon, GmailIcon } from "./SocialIcons";
import { buildMailtoUrl, buildWhatsAppUrl, siteConfig } from "@/config/site";
import { SERVICE_FORM_OPTIONS } from "@/data/content";
import { RevealOnScroll } from "./RevealOnScroll";
import { BtnAvion } from "./BtnAvion";

export interface AdvisoryFormState {
  fullName: string;
  email: string;
  whatsapp: string;
  country: string;
  service: string;
  destination: string;
  description: string;
  acceptPrivacy: boolean;
}

interface AdvisoryFormSectionProps {
  form: AdvisoryFormState;
  onChangeForm: <K extends keyof AdvisoryFormState>(
    field: K,
    value: AdvisoryFormState[K]
  ) => void;
}

type FormErrorKey = keyof AdvisoryFormState | "contact";
type FormErrors = Partial<Record<FormErrorKey, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_PATTERN = /^[+\d\s().-]+$/;

export function isValidInternationalPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || !PHONE_CHARS_PATTERN.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function AdvisoryFormSection({
  form,
  onChangeForm,
}: AdvisoryFormSectionProps) {
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [additionalToggled, setAdditionalToggled] = useState<boolean | null>(null);

  const hasPrefilledOptional = Boolean(
    form.destination.trim() || form.country.trim()
  );
  const showAdditional = additionalToggled ?? hasPrefilledOptional;

  const validateSingleContactField = (
    field: "email" | "whatsapp",
    value: string
  ): string | undefined => {
    const trimmed = value.trim();
    if (!trimmed) return undefined;

    if (field === "email" && !EMAIL_PATTERN.test(trimmed)) {
      return "Ingresa un correo electrónico válido (ejemplo: nombre@dominio.com).";
    }
    if (field === "whatsapp" && !isValidInternationalPhone(trimmed)) {
      return "Ingresa un número válido (7 a 15 dígitos; puede incluir +, espacios, guiones o paréntesis).";
    }
    return undefined;
  };

  const handleBlur = (field: "email" | "whatsapp") => {
    const error = validateSingleContactField(field, form[field]);
    setErrors((prev) => {
      const next = { ...prev };
      if (error) {
        next[field] = error;
      } else {
        delete next[field];
      }
      return next;
    });
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Ingresa tu nombre completo.";
    }

    const emailTrim = form.email.trim();
    const whatsappTrim = form.whatsapp.trim();

    if (!emailTrim && !whatsappTrim) {
      nextErrors.contact =
        "Indica un correo electrónico o un número de WhatsApp para que podamos contactarte.";
    } else {
      const emailErr = validateSingleContactField("email", emailTrim);
      if (emailErr) nextErrors.email = emailErr;

      const whatsappErr = validateSingleContactField("whatsapp", whatsappTrim);
      if (whatsappErr) nextErrors.whatsapp = whatsappErr;
    }

    if (!form.service.trim()) {
      nextErrors.service = "Selecciona el servicio de tu interés.";
    }

    if (!form.description.trim()) {
      nextErrors.description = "Cuéntanos brevemente qué necesitas.";
    }

    if (!form.acceptPrivacy) {
      nextErrors.acceptPrivacy =
        "Debes aceptar la Política de privacidad y el Tratamiento de datos para continuar.";
    }

    return nextErrors;
  };

  const buildStructuredMessage = (): string => {
    const lines: string[] = [
      "Hola, equipo de Traveldom Soluciones. Solicito asesoría con los siguientes datos:",
      "",
      `• Nombre completo: ${form.fullName.trim()}`,
    ];

    if (form.whatsapp.trim()) {
      lines.push(`• WhatsApp de contacto: ${form.whatsapp.trim()}`);
    }
    if (form.email.trim()) {
      lines.push(`• Correo electrónico: ${form.email.trim()}`);
    }

    lines.push(`• Servicio de interés: ${form.service.trim()}`);

    if (form.country.trim()) {
      lines.push(`• País de residencia: ${form.country.trim()}`);
    }
    if (form.destination.trim()) {
      lines.push(`• Destino: ${form.destination.trim()}`);
    }

    lines.push(`• Mensaje: ${form.description.trim()}`);

    return lines.join("\n");
  };

  const handleFieldChange = <K extends keyof AdvisoryFormState>(
    field: K,
    value: AdvisoryFormState[K]
  ) => {
    onChangeForm(field, value);
    if (errors[field] || ((field === "email" || field === "whatsapp") && errors.contact)) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        if (field === "email" || field === "whatsapp") {
          delete updated.contact;
        }
        return updated;
      });
    }
    if (statusMessage) {
      setStatusMessage(null);
      setIsSuccess(false);
    }
  };

  const handleDispatch = (channel: "whatsapp" | "email") => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSuccess(false);
      setStatusMessage(
        "Por favor revisa los campos señalados para preparar tu consulta."
      );
      return;
    }

    setErrors({});
    const message = buildStructuredMessage();

    if (channel === "whatsapp") {
      const whatsappUrl = buildWhatsAppUrl(message);
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      setIsSuccess(true);
      setStatusMessage(
        "Se abrió WhatsApp con tu mensaje preparado. Revísalo y envíalo desde allí."
      );
      return;
    }

    const mailtoUrl = buildMailtoUrl(
      `Solicitud de asesoría: ${form.service} — ${form.fullName.trim()}`,
      message
    );
    window.location.href = mailtoUrl;
    setIsSuccess(true);
    setStatusMessage(
      "Se abrió tu aplicación de correo con el mensaje preparado. Revísalo y envíalo desde allí."
    );
  };

  return (
    <section
      id="contacto"
      className="w-full bg-gradient-to-b from-[#E5F6F8] to-[#F4F9FA] section-pad pb-24 sm:pb-[clamp(2rem,1.65rem+1.25vw,3.25rem)] scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#0E9AA7]/12 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B7D88]">
            Atención personalizada
          </span>
          <h2 className="section-title mt-3 text-[#102D52]">
            Solicita asesoría o cotiza tu viaje
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-[1.0625rem]">
            Completa tus datos esenciales para iniciar una conversación por
            WhatsApp o correo electrónico con nuestros asesores.
          </p>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Columna de información directa en azul océano profundo */}
          <RevealOnScroll variant="left" className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#102D52] bg-[#102D52] p-6 text-white shadow-[var(--shadow-elevated)] sm:p-8">
              <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-white">
                Canales de contacto
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#EAF4FC]/85">
                Estamos disponibles para orientarte sobre visas de turista,
                trámites consulares, traducción de documentos, seguros y
                planificación de viajes.
              </p>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-[#E3B963]">
                    <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#EAF4FC]/70">
                      Correo electrónico
                    </dt>
                    <dd className="mt-0.5 font-medium text-white">
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="hover:text-[#E3B963] underline-offset-4 hover:underline"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-[#E3B963]">
                    <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#EAF4FC]/70">
                      Teléfono / WhatsApp
                    </dt>
                    <dd className="mt-0.5 font-medium text-white">
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#E3B963] underline-offset-4 hover:underline"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-[#E3B963]">
                    <Clock className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#EAF4FC]/70">
                      Horario de atención
                    </dt>
                    <dd className="mt-0.5 text-[#EAF4FC]">
                      {siteConfig.contact.hours}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 border-t border-white/15 pt-6">
                <BtnAvion
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  intensity="ligera"
                  className="w-full"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Conversar por WhatsApp ahora</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </BtnAvion>
              </div>
            </div>

            <div className="rounded-xl border border-[#102D52] border-t-[3px] border-t-[#C9A66B] bg-[#102D52] p-5 text-white shadow-[var(--shadow-elevated)]">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#E3B963]"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed text-white">
                  <p className="font-semibold">Compromiso de transparencia</p>
                  <p className="mt-1 text-[#EAF4FC]/85">{siteConfig.legalDisclaimer}</p>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Formulario simplificado de solicitud de asesoría */}
          <RevealOnScroll variant="right" className="lg:col-span-7" delayMs={100}>
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                handleDispatch("whatsapp");
              }}
              className="rounded-2xl border border-[#102D52] border-t-[3px] border-t-[#C9A66B] bg-[#102D52] p-6 text-white shadow-[var(--shadow-elevated)] sm:p-8"
            >
              <h3 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-white">
                Formulario de solicitud de asesoría
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#EAF4FC]/80">
                Los campos marcados con <span className="text-rose-300">*</span>{" "}
                son obligatorios.
              </p>

              <div className="mt-6 space-y-5">
                {/* 1. Nombre completo */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-[#EAF4FC]"
                  >
                    Nombre completo <span className="text-rose-300">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => handleFieldChange("fullName", e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "error-fullName" : undefined}
                    placeholder="Ej. María Pérez"
                    className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#1a2433] shadow-2xs transition-colors ${
                      errors.fullName
                        ? "border-rose-400 bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-400/30"
                        : "border-white/20 bg-white focus:border-[#E3B963] focus:outline-none focus:ring-2 focus:ring-[#E3B963]/30"
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="error-fullName"
                      role="alert"
                      className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: {errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* 2. Bloque de contacto */}
                <fieldset
                  aria-describedby={
                    errors.contact ? "contact-help error-contact" : "contact-help"
                  }
                  className={`rounded-xl border p-4 sm:p-5 ${
                    errors.contact
                      ? "border-rose-400/70 bg-rose-950/20"
                      : "border-white/15 bg-white/[0.04]"
                  }`}
                >
                  <legend className="px-1.5 font-[family-name:var(--font-poppins)] text-sm font-semibold text-white">
                    ¿Cómo podemos contactarte? <span className="text-rose-300">*</span>
                  </legend>
                  <p
                    id="contact-help"
                    className="text-xs leading-relaxed text-[#EAF4FC]/80"
                  >
                    Indica tu WhatsApp o tu correo electrónico. Puedes completar ambos.
                  </p>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Número de WhatsApp */}
                    <div>
                      <label
                        htmlFor="whatsapp"
                        className="block text-sm font-medium text-[#EAF4FC]"
                      >
                        WhatsApp
                      </label>
                      <input
                        id="whatsapp"
                        name="whatsapp"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        value={form.whatsapp}
                        onChange={(e) => handleFieldChange("whatsapp", e.target.value)}
                        onBlur={() => handleBlur("whatsapp")}
                        aria-invalid={Boolean(errors.whatsapp || errors.contact)}
                        aria-describedby={
                          [
                            errors.whatsapp ? "error-whatsapp" : "",
                            errors.contact ? "error-contact" : "",
                          ]
                            .filter(Boolean)
                            .join(" ") || undefined
                        }
                        placeholder="Ej. +1 809 555 0100"
                        className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#1a2433] shadow-2xs transition-colors ${
                          errors.whatsapp || errors.contact
                            ? "border-rose-400 bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-400/30"
                            : "border-white/20 bg-white focus:border-[#E3B963] focus:outline-none focus:ring-2 focus:ring-[#E3B963]/30"
                        }`}
                      />
                      {errors.whatsapp && (
                        <p
                          id="error-whatsapp"
                          role="alert"
                          className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-300"
                        >
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Error: {errors.whatsapp}</span>
                        </p>
                      )}
                    </div>

                    {/* Correo electrónico */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#EAF4FC]"
                      >
                        Correo electrónico
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => handleFieldChange("email", e.target.value)}
                        onBlur={() => handleBlur("email")}
                        aria-invalid={Boolean(errors.email || errors.contact)}
                        aria-describedby={
                          [
                            errors.email ? "error-email" : "",
                            errors.contact ? "error-contact" : "",
                          ]
                            .filter(Boolean)
                            .join(" ") || undefined
                        }
                        placeholder="correo@ejemplo.com"
                        className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#1a2433] shadow-2xs transition-colors ${
                          errors.email || errors.contact
                            ? "border-rose-400 bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-400/30"
                            : "border-white/20 bg-white focus:border-[#E3B963] focus:outline-none focus:ring-2 focus:ring-[#E3B963]/30"
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="error-email"
                          role="alert"
                          className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-300"
                        >
                          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Error: {errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {errors.contact && (
                    <p
                      id="error-contact"
                      role="alert"
                      className="mt-3 flex items-start gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: {errors.contact}</span>
                    </p>
                  )}
                </fieldset>

                {/* 3. Servicio de interés */}
                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-medium text-[#EAF4FC]"
                  >
                    Servicio de interés <span className="text-rose-300">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={(e) => handleFieldChange("service", e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? "error-service" : undefined}
                    className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#1a2433] shadow-2xs transition-colors ${
                      errors.service
                        ? "border-rose-400 bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-400/30"
                        : "border-white/20 bg-white focus:border-[#E3B963] focus:outline-none focus:ring-2 focus:ring-[#E3B963]/30"
                    }`}
                  >
                    {SERVICE_FORM_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p
                      id="error-service"
                      role="alert"
                      className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: {errors.service}</span>
                    </p>
                  )}
                </div>

                {/* 4. Mensaje */}
                <div>
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium text-[#EAF4FC]"
                  >
                    Mensaje <span className="text-rose-300">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    required
                    rows={4}
                    value={form.description}
                    onChange={(e) => handleFieldChange("description", e.target.value)}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? "error-description" : undefined}
                    placeholder="Cuéntanos brevemente qué necesitas."
                    className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#1a2433] shadow-2xs transition-colors ${
                      errors.description
                        ? "border-rose-400 bg-rose-50 focus:outline-none focus:ring-2 focus:ring-rose-400/30"
                        : "border-white/20 bg-white focus:border-[#E3B963] focus:outline-none focus:ring-2 focus:ring-[#E3B963]/30"
                    }`}
                  />
                  {errors.description && (
                    <p
                      id="error-description"
                      role="alert"
                      className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: {errors.description}</span>
                    </p>
                  )}
                </div>

                {/* 5. Datos adicionales — opcional */}
                <div className="rounded-xl border border-white/15 bg-white/[0.04]">
                  <button
                    id="additional-fields-toggle"
                    type="button"
                    aria-expanded={showAdditional}
                    aria-controls="additional-fields-panel"
                    onClick={() => setAdditionalToggled(!showAdditional)}
                    className="flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-[#EAF4FC] transition-colors hover:bg-white/[0.04] hover:text-white"
                  >
                    <span>Datos adicionales — opcional</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#E3B963] transition-transform duration-300 motion-reduce:transition-none ${
                        showAdditional ? "rotate-180" : "rotate-0"
                      }`}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id="additional-fields-panel"
                    aria-hidden={!showAdditional}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                      showAdditional
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid grid-cols-1 gap-4 border-t border-white/10 px-4 pt-4 pb-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="country"
                            className="block text-sm font-medium text-[#EAF4FC]"
                          >
                            País de residencia
                          </label>
                          <input
                            id="country"
                            name="country"
                            type="text"
                            autoComplete="country-name"
                            tabIndex={showAdditional ? 0 : -1}
                            value={form.country}
                            onChange={(e) => handleFieldChange("country", e.target.value)}
                            placeholder="Ej. República Dominicana"
                            className="mt-1.5 block w-full rounded-md border border-white/20 bg-white px-3.5 py-2.5 text-sm text-[#1a2433] shadow-2xs transition-colors focus:border-[#E3B963] focus:outline-none focus:ring-2 focus:ring-[#E3B963]/30"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="destination"
                            className="block text-sm font-medium text-[#EAF4FC]"
                          >
                            Destino
                          </label>
                          <input
                            id="destination"
                            name="destination"
                            type="text"
                            tabIndex={showAdditional ? 0 : -1}
                            value={form.destination}
                            onChange={(e) => handleFieldChange("destination", e.target.value)}
                            placeholder="Ej. Punta Cana, Estados Unidos, España"
                            className="mt-1.5 block w-full rounded-md border border-white/20 bg-white px-3.5 py-2.5 text-sm text-[#1a2433] shadow-2xs transition-colors focus:border-[#E3B963] focus:outline-none focus:ring-2 focus:ring-[#E3B963]/30"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 6. Aceptación de tratamiento de datos */}
                <div>
                  <label className="flex items-start gap-2.5 text-xs text-[#EAF4FC]/85 cursor-pointer">
                    <input
                      id="acceptPrivacy"
                      type="checkbox"
                      checked={form.acceptPrivacy}
                      onChange={(e) =>
                        handleFieldChange("acceptPrivacy", e.target.checked)
                      }
                      aria-invalid={Boolean(errors.acceptPrivacy)}
                      aria-describedby={
                        errors.acceptPrivacy ? "error-acceptPrivacy" : undefined
                      }
                      className="mt-0.5 h-4 w-4 rounded border-white/30 text-[#C9A66B]"
                    />
                    <span>
                      He leído y acepto la{" "}
                      <Link
                        href="/politica-privacidad"
                        className="font-semibold text-[#E3B963] underline underline-offset-2 hover:text-white"
                      >
                        Política de privacidad
                      </Link>{" "}
                      y la política de{" "}
                      <Link
                        href="/tratamiento-datos"
                        className="font-semibold text-[#E3B963] underline underline-offset-2 hover:text-white"
                      >
                        Tratamiento de datos
                      </Link>
                      . <span className="text-rose-300">*</span>
                    </span>
                  </label>
                  {errors.acceptPrivacy && (
                    <p
                      id="error-acceptPrivacy"
                      role="alert"
                      className="mt-1.5 flex items-start gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: {errors.acceptPrivacy}</span>
                    </p>
                  )}
                </div>
              </div>

              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-lg border px-4 py-3 text-xs leading-relaxed ${
                    isSuccess
                      ? "border-emerald-400/40 bg-emerald-950/60 text-emerald-200"
                      : Object.keys(errors).length > 0
                        ? "border-rose-400/40 bg-rose-950/60 text-rose-200"
                        : "border-[#0E9AA7]/50 bg-white/10 text-[#EAF4FC]"
                  }`}
                >
                  {isSuccess && (
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path className="animate-draw-check" d="M20 6 9 17l-5-5" />
                    </svg>
                  )}
                  <span>{statusMessage}</span>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <BtnAvion
                  type="submit"
                  variant="whatsapp"
                  intensity="completa"
                  className="w-full sm:flex-1"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Continuar en WhatsApp</span>
                </BtnAvion>

                <BtnAvion
                  type="button"
                  variant="gmail"
                  intensity="ligera"
                  onClick={() => handleDispatch("email")}
                  className="w-full sm:w-auto"
                >
                  <GmailIcon className="h-4 w-4 shrink-0" />
                  <span>Continuar por correo</span>
                </BtnAvion>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#EAF4FC]/75">
                Se abrirá WhatsApp o tu aplicación de correo con un mensaje
                preparado. Revísalo y envíalo desde allí.
              </p>
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
