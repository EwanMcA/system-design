import { createContext, useContext } from 'react'

/** Goes to a map, group or area, by id, or to a topic within an area. */
export type Navigate = (id: string, topicId?: string) => void

/** Lets nodes, which React Flow renders, reach the app's navigate function. */
export const NavigateContext = createContext<Navigate>(() => {})

export const useNavigate = () => useContext(NavigateContext)
