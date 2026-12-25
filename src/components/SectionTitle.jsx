import { Mark } from './Logo.jsx'

/** Encabezado centrado con el símbolo del horno. Todas las secciones usan este. */
export const SectionTitle = ({ as: Tag = 'h2', title, children }) => (
  <div className="section-title">
    <Mark />
    <Tag>{title}</Tag>
    {children && <p>{children}</p>}
  </div>
)
