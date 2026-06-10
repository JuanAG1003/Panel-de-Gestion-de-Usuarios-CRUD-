// capa de abstraccion
// no genera dependencia de redux dentro del componente
import { useDispatch, useSelector } from 'react-redux'

export const useAppSelector = useSelector
export const useAppDispatch = useDispatch
