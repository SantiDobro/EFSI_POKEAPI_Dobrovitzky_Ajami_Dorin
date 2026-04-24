const typeColors = {
  fire: '#FF4500', water: '#1E90FF', grass: '#3CB371',
  electric: '#FFD700', psychic: '#FF69B4', ice: '#00CED1',
  dragon: '#7B68EE', dark: '#4A4A4A', fairy: '#FF85C2',
  normal: '#A8A878', fighting: '#C03028', flying: '#98D8D8',
  poison: '#A040A0', ground: '#E0C068', rock: '#B8A038',
  bug: '#A8B820', ghost: '#705898', steel: '#B8B8D0',
}

function PokemonCard({ pokemon }) {
  const tipos = pokemon.types.map(t => t.type.name)
  const colorPrincipal = typeColors[tipos[0]] || '#cc0000'

  return (
    <div id="resultado">
      <div className="card" style={{ '--color': colorPrincipal }}>

        <div className="card-header">
          <span className="pokedex-num">#{String(pokemon.id).padStart(3, '0')}</span>
          <h2>{pokemon.name}</h2>
          <div className="badges">
            {tipos.map(t => (
              <span
                key={t}
                className="badge"
                style={{ background: typeColors[t] || '#888' }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="card-body">
          <div className="img-wrapper">
            <img
              src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
              alt={pokemon.name}
            />
          </div>

          <div className="info-grid">
            <div className="info-box">
              <span>Peso</span>
              <strong>{(pokemon.weight / 10).toFixed(1)} kg</strong>
            </div>
            <div className="info-box">
              <span>Altura</span>
              <strong>{(pokemon.height / 10).toFixed(1)} m</strong>
            </div>
            <div className="info-box">
              <span>Exp base</span>
              <strong>{pokemon.base_experience ?? '?'}</strong>
            </div>
            <div className="info-box">
              <span>Habilidades</span>
              <strong>{pokemon.abilities.map(a => a.ability.name).join(', ')}</strong>
            </div>
          </div>

          <div className="stats">
            {pokemon.stats.map(s => {
              const val = s.base_stat
              const pct = Math.min((val / 255) * 100, 100)
              return (
                <div key={s.stat.name} className="stat-row">
                  <span className="stat-name">{s.stat.name.replace('special-', 'sp.')}</span>
                  <span className="stat-val">{val}</span>
                  <div className="stat-bar">
                    <div
                      className="stat-fill"
                      style={{ width: `${pct}%`, background: colorPrincipal }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </div>
  )
}

export default PokemonCard
