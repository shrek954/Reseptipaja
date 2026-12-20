function Report() {
  return (
    <section className="raportti">
      <h2>Reseptipaja - Harjoitustyön raportti</h2>

      <h3>1. Harjoitustyön esittely</h3>
      <p>
        Harjoitustyössäni toteutin Reseptipaja-nimisen
        verkkosivuston, jonka tarkoituksena on auttaa
        käyttäjää löytämään uusia ruokaideoita.
        Sivustolla voi hakea satunnaisia reseptejä,
        tarkastella ainesosia ja valmistusohjeita
        sekä tallentaa omia suosikkireseptejä.
      </p>
      <p>
        Halusin tehdä sivustosta mahdollisimman
        yksinkertaisen ja helppokäyttöisen.
      </p>

      <h3>2. Käytetyt teknologiat</h3>
      <p>
        Sivusto on toteutettu Reactilla, JavaScriptillä,
        HTML:llä ja CSS:llä. Projektin kehittämisessä
        käytin Viteä.
      </p>
      <p>
        Reseptit haetaan TheMealDB-palvelun
        REST-rajapinnasta fetch-funktiolla.
        Kirjautuminen on toteutettu Firebase
        Authenticationilla ja suosikkireseptit
        tallennetaan Firestore-tietokantaan.
      </p>
      <p>
        Sivusto on julkaistu GitHub Pagesissa.
      </p>

      <h3>3. Sivuston toiminnallisuus</h3>
      <p>
        Reseptipajassa on etusivu, reseptihaku,
        suosikit ja kirjautuminen.
        Käyttäjä voi hakea satunnaisia reseptejä
        ja tarkastella niiden tietoja.
      </p>
      <p>
        Kirjautunut käyttäjä voi tallentaa
        suosikkireseptejä ja poistaa niitä.
        Tallennetut reseptit säilyvät myös
        sivun päivittämisen jälkeen.
      </p>
      <p>
        Reseptit ovat englanninkielisiä,
        koska tiedot haetaan TheMealDB-palvelusta.
      </p>

      <h3>4. Käytettävyys ja saavutettavuus</h3>
      <p>
        Sivuston suunnittelussa pyrin huomioimaan
        Nielsenin käytettävyysheuristiikat
        ja WCAG-saavutettavuusohjeet.
      </p>
      <p>
        Navigointi on yhtenäinen kaikilla sivuilla.
        Painikkeet on nimetty selkeästi ja
        käyttäjälle näytetään ilmoituksia
        esimerkiksi lataamisesta ja virhetilanteista.
      </p>
      <p>
        Saavutettavuuden testitulokset
        täydennetään testauksen jälkeen.
      </p>

      <h3>5. Responsiivisuus</h3>
      <p>
        Sivuston ulkoasussa on käytetty CSS:n
        media query -määrityksiä, joiden avulla
        sisältö mukautuu pienemmille näytöille.
      </p>
      <p>
        Responsiivisuutta testataan tietokoneen
        ja puhelimen näyttökoossa.
      </p>
      <p>
        Testitulokset täydennetään myöhemmin.
      </p>

      <h3>6. Toimivuus eri selaimilla</h3>
      <p>
        Sivuston toimivuus tarkistetaan
        eri selaimilla. Testauksessa tarkistetaan
        navigointi, reseptihaku, kirjautuminen
        ja suosikkien tallentaminen.
      </p>
      <p>
        Käytetyt selaimet ja testitulokset
        täydennetään testauksen jälkeen.
      </p>

      <h3>7. Sivuston latausnopeus</h3>
      <p>
        Sivuston latausnopeutta arvioidaan
        Google PageSpeed Insights -työkalulla.
        Testauksessa tarkastellaan sekä
        mobiili- että tietokonenäkymää.
      </p>
      <p>
        Mittaustulokset ja mahdolliset
        kehityskohteet täydennetään myöhemmin.
      </p>

      <h3>8. Firebase ja Firestore</h3>
      <p>
        Firebase Authenticationin avulla käyttäjä
        voi kirjautua sisään sähköpostiosoitteella
        ja salasanalla.
      </p>
      <p>
        Firestore-tietokantaan tallennetaan
        käyttäjän suosikkireseptit.
        Testasin kirjautumista sekä reseptien
        tallentamista ja poistamista.
        Nämä toiminnot toimivat testauksessani.
      </p>

      <h3>9. Työskentely ja oppiminen</h3>
      <p>
        Reseptipajan tekemisessä hyödynsin
        kurssilla oppimiani asioita.
        Harjoittelin React-komponenttien rakentamista,
        REST-rajapinnan käyttöä sekä kirjautumisen
        ja tietokannan yhdistämistä sivustoon.
      </p>
      <p>
        Sain tekoälyltä apua toteutuksen eri vaiheisiin,
        erityisesti koodin muodostamiseen.
        Kokeilin toimintoja käytännössä ja
        tarkistin niiden toimivuuden itse.
      </p>

      <h3>10. Yhteenveto</h3>
      <p>
        Reseptipajan toteuttaminen auttoi minua
        harjoittelemaan kurssilla opittuja asioita.
        Opin lisää React-sovelluksen rakentamisesta,
        REST-rajapinnan käyttämisestä sekä
        Firebase Authenticationin ja Firestoren
        yhdistämisestä verkkosivustoon.
      </p>
      <p>
        Sivustosta tuli tarkoituksella yksinkertainen,
        jotta sen rakenne ja toiminta ovat helposti
        ymmärrettäviä.
      </p>
      <p>
        Jatkossa sivustoa voisi kehittää esimerkiksi
        lisäämällä mahdollisuuden hakea reseptejä
        nimellä tai kategorialla.
      </p>
    </section>
  )
}

export default Report