import { createContext, useContext } from 'react'

/** Goes to a map, a group, or a bubble at any depth, such as `caching/eviction`. */
export type Navigate = (path: string) => void

/** Lets nodes, which React Flow renders, reach the app's navigate function. */
export const NavigateContext = createContext<Navigate>(() => {})

export const useNavigate = () => useContext(NavigateContext)
