import { useEffect, useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { SafeImage } from './SafeImage';

const MATERIALS = [
  {
    title: 'Mantenimiento preventivo',
    src: '/src/assets/images/client/mantenimiento-preventivo.jpg',
    alt: 'Nova Aura ofrece instalación, reparación y mantenimiento especializado. El polvo, la pelusa y el sarro afectan el funcionamiento y la vida útil del aire acondicionado.',
    width: 1080, height: 1080,
  },
  {
    title: 'Confort en casa',
    src: '/src/assets/images/client/confort-en-casa.jpg',
    alt: 'Minisplit para el hogar: enfriamiento, deshumidificación y asesoría para calcular la carga térmica y elegir el equipo adecuado.',
    width: 1080, height: 1080,
  },
  {
    title: 'Minisplit para el hogar',
    src: '/src/assets/images/client/minisplit-hogar.jpg',
    alt: 'Nova Aura ofrece equipos minisplit para distintas habitaciones del hogar y presupuestos.',
    width: 1080, height: 1080,
  },
  {
    title: 'Venta e instalación',
    src: '/src/assets/images/client/venta-instalacion.jpg',
    alt: 'Anuncio de Nova Aura de venta de minisplit York con instalación sin costo. Solicita cotización al WhatsApp 56 6210 0682.',
    width: 940, height: 788,
  },
  {
    title: 'Marcas y equipos',
    src: '/src/assets/images/client/marcas-equipos.jpg',
    alt: 'Oferta de equipos de distintas marcas, entre ellas York y Carrier, de Nova Aura.',
    width: 1024, height: 1024,
  },
] as const;

export function ClientMaterials() {
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const activeMaterial = selected === null ? null : MATERIALS[selected];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (activeMaterial && dialog && !dialog.open) dialog.showModal();
  }, [activeMaterial]);

  function close() {
    dialogRef.current?.close();
  }

  return (
    <div className="mt-10 sm:mt-12 pt-7 sm:pt-8 border-t border-[#E4F4FF]">
      <h3 className="text-xl sm:text-2xl font-bold tracking-[-0.025em] text-[#0C4A6E]">
        Información de aire acondicionado
      </h3>
      <div className="mt-4 grid grid-flow-col auto-cols-[44%] sm:auto-cols-[31%] lg:grid-flow-row lg:auto-cols-auto lg:grid-cols-5 gap-3 sm:gap-4 overflow-x-auto snap-x snap-proximity pb-2" data-testid="client-materials">
        {MATERIALS.map((material, index) => (
          <button key={material.src} type="button"
            onClick={(event) => { triggerRef.current = event.currentTarget; setSelected(index); }}
            aria-label={`Ampliar: ${material.title}`}
            className="group relative h-full text-left cursor-pointer snap-start flex flex-col overflow-hidden rounded-2xl border border-[#CBE9FD] bg-white hover:border-[#0284C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]">
            <div className="aspect-square w-full bg-[#F3FAFF] overflow-hidden">
              <SafeImage src={material.src} alt={material.alt} width={material.width} height={material.height}
                fallbackTitle={material.title} className="w-full h-full object-contain" />
            </div>
            <div className="min-h-12 flex flex-1 items-center justify-between gap-1.5 px-2.5 sm:px-3 py-2">
              <span className="text-xs sm:text-sm font-semibold leading-snug text-[#0C4A6E]">{material.title}</span>
              <Maximize2 className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
            </div>
          </button>
        ))}
      </div>

      <dialog ref={dialogRef} aria-labelledby="material-dialog-title"
        onClose={() => { setSelected(null); triggerRef.current?.focus(); }}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
        className="m-auto w-[min(92vw,760px)] max-h-[92dvh] overflow-y-auto rounded-2xl p-0 border border-[#CBE9FD] bg-white text-[#0C4A6E] backdrop:bg-[#0C4A6E]/75 shadow-2xl">
        {activeMaterial && (
          <div className="p-3 sm:p-5">
            <div className="flex items-center justify-between gap-3 mb-3">
              <h3 id="material-dialog-title" className="text-lg sm:text-xl font-bold">{activeMaterial.title}</h3>
              <button type="button" onClick={close} aria-label="Cerrar imagen" autoFocus
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#CBE9FD] text-[#0284C7] hover:bg-[#E4F4FF] shrink-0 cursor-pointer">
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <SafeImage key={activeMaterial.src} src={activeMaterial.src} alt={activeMaterial.alt}
              width={activeMaterial.width} height={activeMaterial.height} loading="eager"
              fallbackTitle={activeMaterial.title} className="w-full max-h-[76dvh] object-contain rounded-xl" />
          </div>
        )}
      </dialog>
    </div>
  );
}
