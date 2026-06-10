import { Badge, Button, Card, TextInput, Title } from '@tremor/react'
import { useUserActions } from '../hooks/useUserAction.js'
import { useState } from 'react'

export function CreateNewUser () {
  const { addUser } = useUserActions()
  const [result, setResult] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setResult(null)

    const form = e.target
    const objectData = Object.fromEntries([...new FormData(form)])

    const { name, email, github } = objectData
    if (!name || !email || !github) {
      return setResult('ko')
    }

    addUser({ name, email, github })
    setResult('ok')
    form.reset()
  }
  return (
    <Card style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Title>Cretate New User</Title>
      <form onSubmit={handleSubmit}>
        <TextInput
          style={{ border: 'none' }}
          name='name'
          placeholder='John Delt'
        />
        <TextInput
          name='email'
          placeholder='example@gmail.com'
        />
        <TextInput
          name='github'
          placeholder='Usuario GitHub'
        />

        <div>
          <Button
            type='submit'
            style={{ marginTop: '16px' }}
          >
            Crear usuario
          </Button>
          <span>
            {result === 'ok' && <Badge style={{ color: 'green' }}>Guardado correctamente</Badge>}
            {result === 'ko' && <Badge style={{ color: 'red' }}>Error con los campos</Badge>}
          </span>
        </div>
      </form>
    </Card>
  )
}
