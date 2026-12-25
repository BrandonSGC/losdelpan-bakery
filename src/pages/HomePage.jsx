import { Gallery } from '../features/gallery/Gallery.jsx'
import { Hero } from '../features/hero/Hero.jsx'
import { Locations } from '../features/locations/Locations.jsx'
import { MenuSection } from '../features/menu/MenuSection.jsx'
import { Reviews } from '../features/reviews/Reviews.jsx'
import { Story } from '../features/story/Story.jsx'

/** El orden de la portada se decide aquí, y el del encabezado en NAV (layout/Header.jsx). */
export const HomePage = () => (
  <>
    <Hero />
    <Story />
    <MenuSection />
    <Gallery />
    <Locations />
    <Reviews />
  </>
)
