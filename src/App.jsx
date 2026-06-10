import './App.css'
import { CreateNewUser } from './components/CreateNewUser.jsx'
import ListOfUsers from './components/ListOfUsers.jsx'
import { Toaster } from 'sonner'
function App () {
  return (
    <>
      <ListOfUsers />
      <CreateNewUser />
      <Toaster richColors />
    </>
  )
}

export default App
