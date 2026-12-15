import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  PROJECTS_CATALOG,
  type ProjectCategory,
  type ProjectItem,
} from '../data/novaAuraData';
import { filterProjectsByCategory, resolveActiveProject } from '../utils/catalog';
import { SafeImage } from './SafeImage';

interface ProjectsSectionProps {
  onRequestSimilarProject: (serviceId: string, projectTitle: string) => void;
}

const PROJECT_CATEGORIES: ProjectCategory[] = ['Todos', 'Residencial', 'Comercial', 'Ductería'];

function mapProjectToServiceId(project: ProjectItem): string {
  switch (project.id) {
    case 'residencial-terraza':
      return 'instalacion-ac';
    case 'comercial-oficinas':
      return 'mantenimiento-preventivo';
    case 'ducteria-galeria':
      return 'fabricacion-ductos';
    case 'refrigeracion-gourmet':
      return 'reparacion-refrigeracion';
    default:
      return 'instalacion-ac';
  }
}

export function ProjectsSection({ onRequestSimilarProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Todos');
  const [selectedId, setSelectedId] = useState<string>(PROJECTS_CATALOG[0].id);

  const visibleProjects = filterProjectsByCategory(PROJECTS_CATALOG, activeCategory);
  const activeProject = resolveActiveProject(PROJECTS_CATALOG, selectedId, activeCategory);

  const handleCategoryChange = (category: ProjectCategory) => {
    setActiveCategory(category);
    const nextProject = resolveActiveProject(PROJECTS_CATALOG, selectedId, category);
    if (nextProject) {
      setSelectedId(nextProject.id);
    }
  };

  return (
    <section
      id="proyectos"
      className="scroll-mt-16 py-14 sm:py-20 lg:py-26 bg-white border-t border-[#E4F4FF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header + 2x2 Mobile / Inline Desktop 44px Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 pb-7 sm:pb-10">
          <div className="space-y-2.5 sm:space-y-3 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#0EA5E9]">
              Tipos de proyectos ejecutados
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0C4A6E]">
              Proyectos
            </h2>
            <p className="text-[15px] sm:text-base text-[#0369A1]">
              Selecciona cualquiera de las miniaturas inferiores para ver el proyecto ampliado y sus
              especificaciones técnicas directamente aquí.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar proyectos por categoría"
            className="grid grid-cols-2 sm:inline-flex items-center gap-1.5 sm:gap-1 p-1.5 w-full sm:w-auto rounded-2xl sm:rounded-full bg-[#F3FAFF] border border-[#CBE9FD]"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={isSelected}
                  className={`min-h-11 px-3 sm:px-4 py-2 text-sm font-semibold rounded-xl sm:rounded-full transition-all text-center whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] text-white shadow-[0_6px_16px_-8px_rgba(2,132,199,0.6)]'
                      : 'text-[#0369A1] hover:text-[#0C4A6E] hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Embedded Large Project Showcase (Strictly Inline — Never a Popup Modal) */}
        {activeProject && (
          <div
            data-testid="embedded-project-stage"
            className="rounded-3xl border border-[#C5E6FC] bg-[#F8FCFF] overflow-hidden"
          >
            <div className="relative aspect-[16/9] max-h-[560px] w-full bg-[#E4F4FF] overflow-hidden">
              <SafeImage
                key={activeProject.id}
                src={activeProject.image}
                alt={activeProject.imageAlt}
                fallbackTitle={activeProject.title}
                width={1376}
                height={768}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
            </div>

            <div className="p-5 sm:p-9 lg:p-10 bg-white border-t border-[#D8EEFE]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  {/* Clean chips without dangling middots */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E4F4FF] text-[#0284C7] font-semibold">
                      {activeProject.category}
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F3FAFF] border border-[#D8EEFE] text-[#0369A1]">
                      {activeProject.location}
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F3FAFF] border border-[#D8EEFE] text-[#0C4A6E] font-mono tabular-nums">
                      {activeProject.capacity}
                    </span>
                  </div>

                  <h3
                    data-testid="active-project-title"
                    className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0C4A6E]"
                  >
                    {activeProject.title}
                  </h3>

                  <p className="text-sm font-semibold text-[#0284C7]">
                    Tipo de servicio: {activeProject.serviceType}
                  </p>

                  <p className="text-[15px] sm:text-base leading-relaxed text-[#0369A1]">
                    {activeProject.summary}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between gap-6 lg:pl-6 lg:border-l lg:border-[#E4F4FF]">
                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-[#0C4A6E]">
                      Alcance técnico del proyecto
                    </p>
                    <ul className="space-y-2.5">
                      {activeProject.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#0369A1]"
                        >
                          <Check
                            className="w-4 h-4 text-[#0EA5E9] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex">
                    <button
                      type="button"
                      onClick={() =>
                        onRequestSimilarProject(
                          mapProjectToServiceId(activeProject),
                          activeProject.title
                        )
                      }
                      className="btn-aura-primary btn-aura-icon-mobile w-full sm:w-auto min-h-12 px-2 sm:pl-6 sm:pr-2 py-2 text-sm whitespace-nowrap group"
                    >
                      <span>Solicitar un proyecto similar</span>
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors"
                      >
                        <ArrowRight className="w-4 h-4 text-white transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Interactive Small Thumbnails Strip — Uniform 2px Borders & Equal Height */}
        <div className="mt-5 sm:mt-6">
          <p className="text-xs sm:text-sm font-medium text-[#0369A1] mb-2.5 sm:mb-3">
            Toca una miniatura para incrustar la vista ampliada arriba
          </p>
          <div
            data-testid="project-thumbnails"
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch"
          >
            {visibleProjects.map((project) => {
              const isSelected = activeProject?.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedId(project.id)}
                  aria-pressed={isSelected}
                  className={`group h-full flex flex-col text-left rounded-2xl overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#0284C7] bg-[#F3FAFF] shadow-[0_14px_30px_-18px_rgba(2,132,199,0.55)]'
                      : 'border-[#D8EEFE] bg-white hover:border-[#38BDF8] hover:bg-[#F8FCFF]'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#E4F4FF] shrink-0">
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      width={1376}
                      height={768}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between p-2.5 sm:p-3.5 gap-1.5">
                    <div className="flex items-center justify-between gap-1.5 text-[11px] sm:text-xs font-medium">
                      <span className="text-[#0EA5E9] truncate">{project.category}</span>
                      {isSelected && (
                        <span className="text-[10px] sm:text-[11px] font-semibold text-[#0284C7] whitespace-nowrap shrink-0">
                          Activo
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#0C4A6E] line-clamp-2 leading-snug">
                      {project.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
