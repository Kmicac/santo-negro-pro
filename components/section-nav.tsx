import Link from "next/link"

const sections = [
  { id: "tatami-seguro", label: "Tatami Seguro" },
  { id: "reglas", label: "Reglas" },
  { id: "curso-arbitraje", label: "Curso de Arbitraje" },
]

export function SectionNav() {
  return (
    <nav className="section-dock" aria-label="Navegacion de secciones">
      <div className="section-dock-track">
        {sections.map((section) => (
          <Link key={section.id} href={`#${section.id}`} className="section-dock-tab">
            <span className="section-dock-label">{section.label}</span>
            <span className="section-dock-drop" aria-hidden="true">
              Ir a seccion
            </span>
          </Link>
        ))}
      </div>
    </nav>
  )
}
