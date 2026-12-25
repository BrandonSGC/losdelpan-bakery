import { createContext, useContext } from 'react'

export const ContentContext = createContext(null)

/** @returns contenido y acciones; ver ContentProvider.jsx */
export const useContent = () => useContext(ContentContext)
