import { useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc
} from 'firebase/firestore'

import { auth, db } from './firebase'
import LoginForm from './LoginForm.jsx'
import RecipeCard from './RecipeCard.jsx'
import Report from './Report.jsx'
import './App.css'

function App() {
  const [sivu, setSivu] = useState('etusivu')
  const [kayttaja, setKayttaja] = useState(null)
  const [authLataa, setAuthLataa] = useState(true)

  const [resepti, setResepti] = useState(null)
  const [lataa, setLataa] = useState(false)
  const [virhe, setVirhe] = useState('')

  const [suosikit, setSuosikit] = useState([])
  const [viesti, setViesti] = useState('')

  useEffect(() => {
    const lopeta = onAuthStateChanged(auth, (user) => {
      setKayttaja(user)
      setAuthLataa(false)
      setSuosikit([])
    })

    return () => lopeta()
  }, [])

  useEffect(() => {
    if (!kayttaja) return

    let aktiivinen = true

    async function haeSuosikit() {
      try {
        const tiedot = await getDocs(
          collection(db, 'users', kayttaja.uid, 'favorites')
        )

        if (aktiivinen) {
          setSuosikit(tiedot.docs.map((d) => d.data()))
        }
      } catch {
        if (aktiivinen) {
          setViesti('Suosikkien lataaminen epäonnistui.')
        }
      }
    }

    haeSuosikit()

    return () => {
      aktiivinen = false
    }
  }, [kayttaja])

  async function haeResepti() {
    setLataa(true)
    setVirhe('')
    setResepti(null)

    try {
      const vastaus = await fetch(
        'https://www.themealdb.com/api/json/v1/1/random.php'
      )

      if (!vastaus.ok) {
        throw new Error('Haku epäonnistui')
      }

      const data = await vastaus.json()

      if (!data.meals?.length) {
        throw new Error('Reseptiä ei löytynyt')
      }

      setResepti(data.meals[0])
    } catch {
      setVirhe('Reseptiä ei voitu hakea. Yritä uudelleen.')
    } finally {
      setLataa(false)
    }
  }

  async function tallennaSuosikki(uusiResepti) {
    if (!kayttaja) return

    setViesti('')

    try {
      const id = String(uusiResepti.idMeal)

      await setDoc(
        doc(db, 'users', kayttaja.uid, 'favorites', id),
        uusiResepti
      )

      setSuosikit((vanhat) => [
        ...vanhat.filter((r) => String(r.idMeal) !== id),
        uusiResepti
      ])

      setViesti('Resepti tallennettu suosikkeihin!')
    } catch {
      setViesti('Tallentaminen epäonnistui.')
    }
  }

  async function poistaSuosikki(id) {
    if (!kayttaja) return

    setViesti('')

    try {
      await deleteDoc(
        doc(db, 'users', kayttaja.uid, 'favorites', String(id))
      )

      setSuosikit((vanhat) =>
        vanhat.filter((r) => String(r.idMeal) !== String(id))
      )

      setViesti('Resepti poistettu suosikeista.')
    } catch {
      setViesti('Poistaminen epäonnistui.')
    }
  }

  async function kirjauduUlos() {
    try {
      await signOut(auth)
      setSivu('etusivu')
      setViesti('')
    } catch {
      setViesti('Uloskirjautuminen epäonnistui.')
    }
  }

  return (
    <>
      <header>
        <h1>Reseptipaja 🌿</h1>

        <nav aria-label="Päävalikko">
          <button onClick={() => setSivu('etusivu')}>
            Etusivu
          </button>

          <button onClick={() => setSivu('reseptit')}>
            Reseptit
          </button>

          <button onClick={() => setSivu('suosikit')}>
            Suosikit
          </button>

          <button onClick={() => setSivu('raportti')}>
  Raportti
</button>

          {!authLataa && (
            kayttaja ? (
              <button onClick={kirjauduUlos}>
                Kirjaudu ulos
              </button>
            ) : (
              <button onClick={() => setSivu('kirjautuminen')}>
                Kirjautuminen
              </button>
            )
          )}
        </nav>
      </header>

      <main>
        {authLataa && <p>Kirjautumistilaa tarkistetaan...</p>}

        {!authLataa && kayttaja && (
          <p>Kirjautunut: {kayttaja.email}</p>
        )}

        <p role="status" aria-live="polite">{viesti}</p>

        {sivu === 'etusivu' && (
          <section>
            <h2>Tervetuloa Reseptipajaan!</h2>

            <p>
              Löydä uusia ruokaideoita helposti.
              Voit hakea reseptejä ja tallentaa suosikkisi.
            </p>

            <button onClick={() => setSivu('reseptit')}>
              Tutustu resepteihin
            </button>
          </section>
        )}

        {sivu === 'reseptit' && (
          <section>
            <h2>Löydä uusi resepti 🍲</h2>

            <button onClick={haeResepti} disabled={lataa}>
              {lataa ? 'Haetaan...' : 'Hae satunnainen resepti'}
            </button>

            <p role="status" aria-live="polite">
              {virhe || (lataa ? 'Reseptiä haetaan...' : '')}
            </p>

            {resepti && (
              <RecipeCard
                resepti={resepti}
                tallenna={tallennaSuosikki}
                voiTallentaa={Boolean(kayttaja)}
              />
            )}

            {!kayttaja && (
              <p>Kirjaudu sisään tallentaaksesi suosikkeja.</p>
            )}
          </section>
        )}

        {sivu === 'suosikit' && (
          <section>
            <h2>Omat suosikit ❤️</h2>

            {!kayttaja ? (
              <p>Kirjaudu sisään nähdäksesi suosikkisi.</p>
            ) : suosikit.length === 0 ? (
              <p>Sinulla ei ole vielä tallennettuja reseptejä.</p>
            ) : (
              suosikit.map((r) => (
                <div key={r.idMeal} className="suosikki">
                  <RecipeCard
                    resepti={r}
                    voiTallentaa={false}
                  />

                  <button onClick={() => poistaSuosikki(r.idMeal)}>
                    Poista suosikeista
                  </button>
                </div>
              ))
            )}
          </section>
        )}

        {sivu === 'kirjautuminen' && (
          kayttaja ? (
            <section>
              <h2>Olet kirjautunut sisään</h2>
              <p>{kayttaja.email}</p>
            </section>
          ) : (
            <LoginForm />
          )
        )}
      </main>
      {sivu === 'raportti' && <Report />}

      <footer>
        <p>Reseptipaja | Harjoitustyö 2026</p>
      </footer>
    </>
  )
}

export default App