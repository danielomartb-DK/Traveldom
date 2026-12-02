"use client";

import { getImageProps } from "next/image";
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
  const commonImg = {
    alt: "",
    sizes: "100vw",
    quality: 92 as const,
  };

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...commonImg,
    width: 1024,
    height: 576,
    src: "/images/hero-caribe-desktop.webp",
  });

  const {
    props: { srcSet: tabletSrcSet },
  } = getImageProps({
    ...commonImg,
    width: 864,
    height: 576,
    src: "/images/hero-caribe-tablet.webp",
  });

  const {
    props: { srcSet: mobileSrcSet, src: mobileFallbackSrc, sizes: mobileSizes },
  } = getImageProps({
    ...commonImg,
    width: 350,
    height: 576,
    src: "/images/hero-caribe-mobile.webp",
  });

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#061830] text-white lg:min-h-[min(100svh,820px)]"
    >
      {/* Fotografía responsive optimizada mediante variantes derivadas del archivo original */}
      <picture className="pointer-events-none absolute inset-0 z-0 block h-full w-full">
        <source media="(min-width: 1024px)" srcSet={desktopSrcSet} sizes="100vw" />
        <source media="(min-width: 640px)" srcSet={tabletSrcSet} sizes="100vw" />
        <img
          src={mobileFallbackSrc}
          srcSet={mobileSrcSet}
          sizes={mobileSizes}
          alt=""
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
      </picture>

      {/* Degradado horizontal para legibilidad a la izquierda manteniendo la costa derecha luminosa */}
      <div aria-hidden="true" className="hero-overlay" />

      {/* Protección superior discreta para el menú */}
      <div aria-hidden="true" className="hero-top-scrim" />

      {/* Contenido principal alineado al eje izquierdo de 1280px */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 pt-[84px] pb-6 sm:px-6 sm:pt-[96px] sm:pb-7 lg:px-8 lg:pt-[clamp(86px,11vh,106px)] lg:pb-[clamp(18px,3vh,32px)]">
        <div className="mt-1 mb-auto max-w-[600px] xl:max-w-[630px] hero-fade-up lg:mt-3">
          {/* Cápsula de ubicación */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#081C38]/55 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF7F2] backdrop-blur-sm sm:text-xs">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-[#E3B963]"
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <span>REPÚBLICA DOMINICANA</span>
            </span>
          </div>

          {/* Titular principal con jerarquía fluida y distribución en 3 líneas en escritorio */}
          <h1
            className="mt-4 font-[family-name:var(--font-poppins)] text-[clamp(2.125rem,1.7rem+1.8vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white drop-shadow-[0_2px_14px_rgba(6,24,48,0.45)] sm:text-[46px] lg:text-[56px] min-[1440px]:text-[62px] 2xl:text-[64px]"
            style={{ textWrap: "normal" }}
          >
            <span className="lg:block">Tu próximo viaje</span>{" "}
            <span className="lg:block">comienza con una</span>{" "}
            <span className="italic text-[#E3B963] lg:block">
              buena asesoría.
            </span>
          </h1>

          {/* Descripción */}
          <p className="mt-5 max-w-[33rem] text-[15.5px] leading-relaxed text-white/95 drop-shadow-[0_1px_8px_rgba(6,24,48,0.45)] sm:text-[17px] lg:text-[18px]">
            Asesoría de viajes, orientación sobre visas y experiencias diseñadas
            desde República Dominicana.
          </p>

          {/* Botones principales */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <BtnAvion
              href="#contacto"
              variant="primario"
              intensity="completa"
              className="w-full sm:w-auto !min-h-[50px] !px-7 !font-semibold !text-[#081C38]"
            >
              Solicita asesoría
            </BtnAvion>

            <BtnAvion
              href="#servicios"
              variant="secundario"
              intensity="completa"
              className="w-full sm:w-auto !min-h-[50px] !px-7 !border !border-white/60 !bg-[#081C38]/50 !font-medium !text-white !shadow-none backdrop-blur-md hover:!border-white hover:!bg-[#081C38]/75"
            >
              Conoce nuestros servicios
            </BtnAvion>
          </div>
        </div>

        {/* Franja inferior de beneficios y aviso consular */}
        <div className="mt-8 lg:mt-10">
          <div className="w-full rounded-2xl border border-white/20 bg-[#061830]/60 px-4 py-2.5 shadow-[0_10px_28px_rgba(4,16,34,0.28)] backdrop-blur-md lg:flex lg:min-h-[52px] lg:w-fit lg:items-center lg:px-5 lg:py-2.5">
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
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white">
                      <Icon
                        className="h-[18px] w-[18px] sm:h-5 sm:w-5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-[13px] font-medium leading-snug text-white/95 sm:text-[14px] lg:whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-3 inline-block w-fit max-w-[calc(100%-4.25rem)] rounded-lg border border-white/10 bg-[#061830]/55 px-3 py-1.5 text-[13px] font-normal leading-[1.5] text-white/95 backdrop-blur-xs md:max-w-[min(56rem,calc(100%-4.75rem))] md:text-[14px]">
            Asesoría privada independiente. La resolución de visas es facultad
            exclusiva de las autoridades consulares correspondientes.
          </p>
        </div>
      </div>
    </section>
  );
}
