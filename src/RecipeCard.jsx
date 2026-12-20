function RecipeCard({ resepti, tallenna, voiTallentaa }) {
  const ainesosat = []

  for (let i = 1; i <= 20; i++) {
    const aine = resepti[`strIngredient${i}`]
    const maara = resepti[`strMeasure${i}`]

    if (aine && aine.trim()) {
      ainesosat.push(`${maara || ''} ${aine}`.trim())
    }
  }

  return (
    <article>
      <h3>{resepti.strMeal}</h3>

      <img
        src={resepti.strMealThumb}
        alt={`Ruoka: ${resepti.strMeal}`}
        className="reseptikuva"
      />

      <p><strong>Kategoria:</strong> {resepti.strCategory}</p>
      <p><strong>Alue:</strong> {resepti.strArea}</p>

      <h4>Ainesosat</h4>

      <ul className="ainesosat">
        {ainesosat.map((aine, index) => (
          <li key={index}>{aine}</li>
        ))}
      </ul>

      <h4>Valmistusohje</h4>
      <p className="ohje">{resepti.strInstructions}</p>

      {voiTallentaa && (
        <button onClick={() => tallenna(resepti)}>
          Tallenna suosikkeihin ❤️
        </button>
      )}
    </article>
  )
}

export default RecipeCard