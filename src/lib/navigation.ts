import { createContext, useContext } from 'react'

export type Navigate = (areaId?: string, topicId?: string) => void

/** Lets nodes, which React Flow renders, reach the app's navigate function. */
export const NavigateContext = createContext<Navigate>(() => {})

export const useNavigate = () => useContext(NavigateContext)
