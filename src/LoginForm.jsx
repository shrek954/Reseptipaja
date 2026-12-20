import { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from './firebase'

function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [virhe, setVirhe] = useState('')
  const [lataa, setLataa] = useState(false)

  async function kirjaudu(e) {
    e.preventDefault()
    setVirhe('')
    setLataa(true)

    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch {
      setVirhe('Kirjautuminen epäonnistui. Tarkista tunnuksesi.')
    } finally {
      setLataa(false)
    }
  }

  return (
    <section>
      <h2>Kirjaudu sisään</h2>

      <form onSubmit={kirjaudu}>
        <label htmlFor="email">Sähköposti</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Salasana</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={lataa}>
          {lataa ? 'Kirjaudutaan...' : 'Kirjaudu'}
        </button>
      </form>

      {virhe && <p role="alert">{virhe}</p>}
    </section>
  )
}

export default LoginForm