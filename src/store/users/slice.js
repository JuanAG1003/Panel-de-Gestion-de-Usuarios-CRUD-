// el slice es un pedaso de la store
// contiene el estado y acciones que tienen que ver con ella misma
import { createSlice } from '@reduxjs/toolkit'

const DEFAULT_STATE = [
  {
    id: '1',
    name: 'Isabel Vasques',
    email: 'sisa@gmail.com',
    github: 'sisaBebe'
  },
  {
    id: '2',
    name: 'Carlos Mendoza',
    email: 'cmendoza@gmail.com',
    github: 'carlosDev'
  },
  {
    id: '3',
    name: 'Elena Rostova',
    email: 'elena.rost@gmail.com',
    github: 'elenaCode'
  },
  {
    id: '4',
    name: 'Mateo Silva',
    email: 'msilva@gmail.com',
    github: 'mateoTech'
  }
]

const initialState = (() => {
  const persistendState = localStorage.getItem('__redux__state__')
  if (persistendState) return JSON.parse(persistendState).users
  return DEFAULT_STATE
})()

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addNewUser: (state, action) => {
      const id = crypto.randomUUID()
      state.push({ id, ...action.payload })
      // return [...state, { id, ...action.payload }] con redux toolkit se puede modificar/mutar el estado directamente sin necesidad de generar uno nuevo
      //! solo mutar el estado directamente con redux
    },
    deleteUserById: (state, action) => {
      const id = action.payload
      return state.filter((user) => user.id !== id)
    },
    rollbackUser: (state, action) => {
      const idUserAlreadyDefined = state.some(user => user.id === action.payload.id)
      if (!idUserAlreadyDefined) {
        state.push(action.payload)
      }
    }
  },
})

export default usersSlice.reducer

export const { addNewUser, deleteUserById, rollbackUser } = usersSlice.actions
