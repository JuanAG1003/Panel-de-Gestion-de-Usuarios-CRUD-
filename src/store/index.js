// la store es donde se guardan todas las cosas de la aplicacion
// necesita el provider para proveerlo
import { configureStore } from '@reduxjs/toolkit'
import usersReducer, { rollbackUser } from './users/slice.js'
import { toast } from 'sonner'

// um Middelware es una funcion que recupera la store, devuelve una funcion que recupera un metodo next
// el next tiene que devolver una funcion que recupera un metodo action
// no se pasan los parametro (store, next, action) porque la ejecucuion de cada uno de los metodos esta pasando en un momento distinto, por ello se necesitan 3 funciones
const persistanceLocalStorageMiddleware = store => next => action => {
  // antes
  next(action)
  // despues
  localStorage.setItem('__redux__state__', JSON.stringify(store.getState()))
}

const syncWithDatabaseMiddleware = store => next => action => {
  const { type, payload } = action
  const previosuState = store.getState()

  next(action)

  if (type === 'users/deleteUserById') {
    const userIdToRemove = payload
    const userToRemove = previosuState.users.find(user => user.id === payload) // usuario eliminado

    fetch(`https://jsonplaceholder.typicode.com/users/${payload}`, {
      method: 'DELETE'
    })
      .then(res => {
        if (res.ok) toast.success(`Usuario ${payload} eliminado correctamente`)
        // throw new Error('Error al eliminar el usuario')
      })
      .catch(err => {
        toast.error(`Error deleting user ${userIdToRemove}`)
        if (userToRemove) store.dispatch(rollbackUser(userToRemove))  // rollback
        console.log(`Error deleting user: ${err.status}`)
      })
  }
}

export const store = configureStore({
  reducer: {
    users: usersReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(persistanceLocalStorageMiddleware, syncWithDatabaseMiddleware)
})

/*
  Un middleware es un intermediario o "filtro" que se ejecuta entre el momento en que envías una acción (dispatch) y el momento en que esa acción llega al reducer para cambiar el estado.
  Sirve para interceptar las acciones y realizar tareas secundarias automáticamente. Sus funciones principales son:
  *Peticiones asíncronas: Consultar APIs externas antes de actualizar el estado (como hace redux-thunk).
  *Monitoreo y Logs: Registrar en la consola qué acción se ejecutó y cómo cambió el estado (como redux-logger).
  *Seguridad y Filtros: Bloquear, modificar o redirigir acciones si no se cumplen ciertas condiciones (por ejemplo, verificar si el usuario está autenticado).
*/

/*
  Tres reglas clave para configurar middlewares hoy:
  *Usa la función callback: Siempre pasa (getDefaultMiddleware) => ....
  *Mantén los middlewares base: Usa .concat() o .prepend() sobre getDefaultMiddleware() para no perder los middlewares por defecto como Thunk.
  *Evita arreglos manuales: No uses la propagación de arreglos ([...getDefaultMiddleware(), miMiddleware]), ya que puede perder la seguridad de tipado en TypeScript.

  Tanto .concat() como .prepend() se usan para agregar tus propios middlewares personalizados al arreglo de middlewares que Redux Toolkit trae por defecto, protegiendo la configuración interna del sistema.

  ¿Para qué sirve .concat()?
  Sirve para agregar tus middlewares al final de la lista.
  *Cuándo usarlo: Es la opción estándar para la mayoría de los middlewares, como los de registro de logs (redux-logger) o analíticas.
  *Comportamiento: Los middlewares por defecto de Redux se ejecutan primero, y el tuyo se ejecuta al último.

  ¿Para qué sirve .prepend()?
  Sirve para agregar tus middlewares al principio de la lista.
  *Cuándo usarlo: Es indispensable para middlewares que necesitan interceptar las acciones inmediatamente, antes de que cualquier otra lógica (como las llamadas asíncronas de Thunk) las procese. Un ejemplo típico es el middleware de redux-immutable-state-invariant.
  *Comportamiento: Tu middleware personalizado se ejecuta antes que todos los middlewares por defecto.

  ¿Por qué se usan estos métodos en lugar de arreglos normales?No eliminan lo importante: Si sobreescribes el arreglo a mano, borras middlewares internos críticos (como el que permite hacer peticiones asíncronas).Compatibilidad con TypeScript: Están diseñados específicamente para que tu editor de código siga reconociendo los tipos de datos exactos de tus acciones y del estado.
*/
