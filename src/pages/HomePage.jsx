import { GalleryPreview } from '../features/gallery/GalleryPreview.jsx'
import { Hero } from '../features/hero/Hero.jsx'
import { Locations } from '../features/locations/Locations.jsx'
import { MenuSection } from '../features/menu/MenuSection.jsx'
import { Reviews } from '../features/reviews/Reviews.jsx'
import { Story } from '../features/story/Story.jsx'

/** El orden de la portada se decide aquí: cada sección es independiente. */
export const HomePage = () => (
  <>
    <Hero />
    <MenuSection />
    <Story />
    <Locations />
    <Reviews />
    <GalleryPreview />
  </>
)
