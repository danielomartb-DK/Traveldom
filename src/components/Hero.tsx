"use client";

import Image from "next/image";
import {
  MapPin,
  Globe,
  ShieldCheck,
  Compass,
  Sparkles,
} from "lucide-react";
import { BtnAvion } from "./BtnAvion";

const HERO_BENEFITS = [
  {
    icon: Globe,
    label: "Destinos globales",
  },
  {
    icon: ShieldCheck,
    label: "Asesoría independiente",
  },
  {
    icon: Compass,
    label: "Acompañamiento real",
  },
  {
    icon: Sparkles,
    label: "Viajes a tu medida",
  },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#061830] text-white lg:min-h-[min(100svh,810px)]"
    >
      {/* Fotografía de fondo limpia cubriendo todo el hero */}
      <Image
        src="/images/hero-caribe-pareja.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-[76%_center] sm:object-center"
      />

      {/* Degradado superior para contraste de la cabecera */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,24,48,0.50) 0%, rgba(6,24,48,0) 30%)",
        }}
      />

      {/* Degradado horizontal en tableta/escritorio; refuerzo vertical en móvil para legibilidad del texto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] sm:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,24,48,0.72) 0%, rgba(6,24,48,0.52) 45%, rgba(6,24,48,0.42) 72%, rgba(6,24,48,0.78) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hidden sm:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(6,24,48,0.76) 0%, rgba(6,24,48,0.54) 40%, rgba(6,24,48,0.12) 75%, rgba(6,24,48,0.06) 100%)",
        }}
      />

      {/* Contenido principal alineado sobre el eje izquierdo de 1280px y adaptable a portátiles de 15.6" */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 pt-22 pb-6 sm:px-6 sm:pt-24 sm:pb-7 lg:px-8 lg:pt-[clamp(5.25rem,10.5vh,7.5rem)] lg:pb-[clamp(1rem,2.4vh,2.25rem)]">
        <div className="hero-main-block my-auto max-w-[650px] space-y-3.5 py-2 sm:space-y-4 sm:py-3 lg:space-y-[clamp(0.65rem,1.6vh,1.25rem)] lg:py-[clamp(0.25rem,1.1vh,1.5rem)] hero-fade-up">
          {/* Cápsula de ubicación */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#081C38]/55 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF7F2] backdrop-blur-sm sm:py-1.5 sm:text-xs">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-[#E3B963]"
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <span>REPÚBLICA DOMINICANA</span>
            </span>
          </div>

          {/* Titular principal fluido respecto al ancho y alto útil */}
          <h1
            className="font-[family-name:var(--font-poppins)] text-[clamp(2rem,min(1.45rem+2.8vw,0.8rem+5.5vh),4rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white drop-shadow-[0_2px_14px_rgba(6,24,48,0.45)] lg:leading-[1.06]"
            style={{ textWrap: "normal" }}
          >
            <span className="lg:block">Tu próximo viaje</span>{" "}
            <span className="lg:block">comienza con una</span>{" "}
            <span className="italic text-[#E3B963] lg:block">
              buena asesoría.
            </span>
          </h1>

          {/* Descripción */}
          <p className="max-w-[33rem] text-[15px] leading-relaxed text-white/90 drop-shadow-[0_1px_8px_rgba(6,24,48,0.45)] sm:text-[17px] lg:text-[clamp(0.95rem,1.9vh,1.125rem)]">
            Asesoría de viajes, orientación sobre visas y experiencias diseñadas
            desde República Dominicana.
          </p>

          {/* Botones de acción */}
          <div className="flex flex-col gap-3 pt-0.5 sm:flex-row sm:items-center sm:gap-4">
            <BtnAvion
              href="#contacto"
              variant="primario"
              intensity="completa"
              className="w-full sm:w-auto !min-h-[clamp(44px,5.8vh,52px)] !px-7 !font-semibold !text-[#081C38]"
            >
              Solicita asesoría
            </BtnAvion>

            <BtnAvion
              href="#servicios"
              variant="secundario"
              intensity="completa"
              className="w-full sm:w-auto !min-h-[clamp(44px,5.8vh,52px)] !px-7 !border !border-white/55 !bg-[#081C38]/45 !font-medium !text-white !shadow-none backdrop-blur-md hover:!border-white hover:!bg-[#081C38]/70"
            >
              Conoce nuestros servicios
            </BtnAvion>
          </div>
        </div>

        {/* Franja inferior de beneficios y aviso legal */}
        <div className="mt-4 lg:mt-[clamp(0.5rem,1.8vh,1.75rem)]">
          <div className="w-full rounded-2xl border border-white/20 bg-[#081C38]/55 px-4 py-2.5 shadow-[0_10px_28px_rgba(4,16,34,0.28)] backdrop-blur-md lg:w-fit lg:px-5 lg:py-[clamp(0.55rem,1.1vh,0.875rem)]">
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/20">
              {HERO_BENEFITS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2.5 ${
                      idx > 0 ? "lg:pl-5" : ""
                    } ${idx < HERO_BENEFITS.length - 1 ? "lg:pr-5" : ""}`}
                  >
                    <Icon
                      className="h-4.5 w-4.5 shrink-0 text-white/85"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span className="text-[12px] font-medium leading-snug text-white/90 sm:text-[13px] lg:whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-2.5 inline-block w-fit max-w-[calc(100%-4.25rem)] rounded-lg border border-white/10 bg-[#061830]/50 px-3 py-1.5 text-[13px] leading-[1.5] text-white/95 backdrop-blur-xs md:max-w-[min(56rem,calc(100%-4.75rem))] md:text-[14px]">
            Asesoría privada independiente. La resolución de visas es facultad
            exclusiva de las autoridades consulares correspondientes.
          </p>
        </div>
      </div>
    </section>
  );
}
