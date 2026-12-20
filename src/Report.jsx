import mobile from './assets/mobile.png'
import desktop from './assets/desktop.png'
import wave from './assets/wave.png'
function Report() {
  return (
    <section className="raportti">
      <h2>Reseptipaja - Harjoitustyö</h2>

     <h3>Responsiivisuus eri kokoisilla näytöillä</h3>

 <p>
  Testasin Reseptipajan responsiivisuutta
  tietokoneella ja omalla puhelimellani.
  Sivuston ulkoasu mukautui hyvin
  molempiin näyttökokoihin.
</p>

<p>
  Puhelimella navigointi, tekstit ja
  painikkeet näkyivät selkeästi.
  Sivuston käyttäminen onnistui
  ilman ongelmia.
</p>

<p>
  Responsiivisuus on toteutettu CSS:n
  media query -määrityksillä.
  Testauksen perusteella sivusto
  toimii hyvin sekä tietokoneella
  että mobiililaitteella.
</p>

      <h3>Toimivuus eri selaimilla</h3>

<p>
  Testasin Reseptipajan ulkoasua
  Google Chromella ja Microsoft Edgellä.
</p>

<p>
  Sivusto näytti molemmissa selaimissa
  samanlaiselta ja ulkoasu oli selkeä.
  Navigointi ja sivuston rakenne
  näyttivät toimivan hyvin.
</p>

<ul>
  <li>Google Chrome: Ulkoasu kunnossa.</li>
  <li>Microsoft Edge: Ulkoasu kunnossa.</li>
</ul>

<p>
  Testauksen perusteella sivuston
  ulkoasu toimii hyvin molemmissa selaimissa.
</p>

   <h3>Sivujen latautumisaika</h3>

<p>
  Testasin Reseptipajan latausnopeutta Google
  PageSpeed Insights -työkalulla 20.12.2026.
  Testasin sivuston sekä mobiili- että
  tietokonenäkymässä.
</p>

<p>
  <strong>Mobiilitestin tulokset:</strong>
</p>

<ul>
  <li>Suorituskyky: 100/100</li>
  <li>Saavutettavuus: 100/100</li>
  <li>Parhaat käytännöt: 100/100</li>
  <li>Hakukoneoptimointi: 90/100</li>
  <li>Ensimmäinen sisältö latautui 0,9 sekunnissa.</li>
</ul>
<figure>
  <img
    src={mobile}
    alt="Reseptipajan mobiilitestin tulokset"
    className="raportti-kuva"
  />
  <figcaption>
    Kuva 1. Reseptipajan mobiilitestin tulokset.
  </figcaption>
</figure>

<p>
  <strong>Tietokonetestin tulokset:</strong>
</p>

<ul>
  <li>Suorituskyky: 100/100</li>
  <li>Saavutettavuus: 100/100</li>
  <li>Parhaat käytännöt: 100/100</li>
  <li>Hakukoneoptimointi: 90/100</li>
  <li>Ensimmäinen sisältö latautui 0,2 sekunnissa.</li>
</ul>
<figure>
  <img
    src={desktop}
    alt="Reseptipajan tietokonetestin tulokset"
    className="raportti-kuva"
  />
  <figcaption>
    Kuva 2. Reseptipajan tietokonetestin tulokset.
  </figcaption>
</figure>

<p>
  Tulosten perusteella sivuston etusivu latautuu
  erittäin nopeasti molemmissa testatuissa
  näyttökoissa.
</p>

<p>
  Testissä havaittiin myös kehityskohteita.
  JavaScript-tiedostojen kokoa voisi pienentää
  poistamalla käyttämätöntä koodia.
  Hakukoneoptimointia voisi parantaa lisäämällä
  sivustolle meta description -kuvauksen.
</p>

<h3>Saavutettavuuden testaus</h3>

<p>
  Testasin Reseptipajan saavutettavuutta
  WAVE Web Accessibility Evaluation Tool
  -työkalulla.
</p>

<p>
  Testin tulokset olivat seuraavat:
</p>

<ul>
  <li>Virheet: 0</li>
  <li>Kontrastivirheet: 0</li>
  <li>Varoitukset: 0</li>
  <li>AIM Score: 10/10</li>
</ul>
<figure>
  <img
    src={wave}
    alt="Reseptipajan WAVE-saavutettavuustestin tulokset"
    className="raportti-kuva"
  />
  <figcaption>
    Kuva 3. Reseptipajan WAVE-saavutettavuustestin tulokset.
  </figcaption>
</figure>

<p>
  WAVE ei löytänyt automaattisessa tarkistuksessa
  saavutettavuusvirheitä. Sivustolla on käytetty
  semanttisia HTML-elementtejä, kuten header,
  nav, main ja footer.
</p>

<p>
  Tulokset olivat hyvät, mutta automaattinen
  testaus ei yksin varmista kaikkien
  WCAG-vaatimusten täyttymistä.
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