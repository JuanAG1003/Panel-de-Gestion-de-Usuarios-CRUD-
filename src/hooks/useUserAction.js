import { useAppDispatch } from '../hooks/store.js'
import { addNewUser, deleteUserById } from '../store/users/slice.js'

export function useUserActions () {
  const dispatch = useAppDispatch()

  const addUser = ({ name, email, github }) => {
    dispatch(addNewUser({ name, email, github }))
  }

  const removeUser = (id) => {
    dispatch(deleteUserById(id))
  }

  return { addUser, removeUser }
}
