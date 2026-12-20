function Report() {
  return (
    <section className="raportti">
      <h2>Reseptipaja - Harjoitustyö</h2>

      <h3>Responsiivisuus eri kokoisilla näytöillä</h3>

      <p>
        Reseptipajan ulkoasu on toteutettu CSS:n avulla.
        Sivustolla on käytetty media query -määrityksiä,
        jotta sisältö mukautuu myös pienemmille näytöille.
      </p>

      <p>
        Responsiivisuutta testataan tietokoneella ja
        mobiililaitteen näyttökoossa. Testauksessa
        tarkistetaan navigointi, tekstien luettavuus
        ja reseptikuvien skaalautuminen.
      </p>

      <p>
        <strong>Testitulokset:</strong> Lisätään testauksen jälkeen.
      </p>

      <h3>Toimivuus eri selaimilla</h3>

      <p>
        Reseptipajan toimivuutta testataan eri selaimilla.
        Testauksessa tarkistetaan sivuston navigointi,
        reseptihaku, kirjautuminen sekä suosikkireseptien
        tallentaminen ja poistaminen.
      </p>

      <p>
        <strong>Testitulokset:</strong> Lisätään testauksen jälkeen.
      </p>

      <h3>Sivujen latautumisaika</h3>

      <p>
        Sivuston latausnopeutta mitataan Google
        PageSpeed Insights -työkalulla.
        Mittaukset tehdään mobiili- ja tietokonenäkymässä.
      </p>

      <p>
        Tulosten perusteella arvioidaan,
        tarvitseeko sivuston suorituskykyä parantaa
        esimerkiksi kuvien kokoa pienentämällä.
      </p>

      <p>
        <strong>Testitulokset:</strong> Lisätään testauksen jälkeen.
      </p>

      <h3>Käytetyt teknologiat</h3>

      <p>
        Reseptipaja on toteutettu Reactilla,
        JavaScriptillä, HTML:llä ja CSS:llä.
      </p>

      <p>
        Reseptit haetaan TheMealDB-palvelun
        REST-rajapinnasta. Kirjautuminen on toteutettu
        Firebase Authenticationilla ja suosikkireseptit
        tallennetaan Firestore-tietokantaan.
      </p>

      <p>
        Sivusto on julkaistu GitHub Pagesissa.
      </p>

      <h3>Yhteenveto</h3>

      <p>
        Reseptipaja on yksinkertainen ruokasivusto,
        jossa käyttäjä voi hakea satunnaisia reseptejä
        ja tallentaa suosikkejaan.
      </p>

      <p>
        Sivustolla on yhtenäinen vihreä ulkoasu
        ja selkeä navigointi. Toteutuksessa on pyritty
        huomioimaan käytettävyys ja saavutettavuus.
      </p>

      <p>
        Harjoitustyössä hyödynsin kurssilla opittuja
        teknologioita. Sain myös tekoälyltä apua
        koodin muodostamiseen ja toteutuksen ohjeistukseen.
        Testasin sivuston toimintoja itse.
      </p>

      <p>
        Sivuston keskeiset toiminnot, kuten reseptihaku,
        kirjautuminen ja suosikkien tallentaminen,
        ovat toimineet omissa testeissäni.
      </p>
    </section>
  )
}

export default Report