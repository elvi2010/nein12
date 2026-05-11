<div className="card">

  {item.top && <div className="badge">🔥 TOP</div>}

  <h3>{item.title}</h3>

  <p className="game">🎮 {item.game}</p>

  <p className="seller">👤 {item.seller}</p>

  <p className="rating">⭐ {item.rating}</p>

  <b>{item.price}</b>

  <button>Купить</button>

</div>