import { useState } from "react";
import "./styles/app.css";
function App() {
  const [page, setPage] = useState("home");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [user, setUser] = useState(null);

  const [products, setProducts] = useState([
    { id: 1, title: "CS2 Prime Account", price: "12€", game: "CS2" },
    { id: 2, title: "Fortnite Skins Pack", price: "8€", game: "Fortnite" },
    { id: 3, title: "Steam GTA V Account", price: "15€", game: "Steam" },
    { id: 4, title: "Valorant Gold Account", price: "10€", game: "Valorant" }
  ]);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [game, setGame] = useState("");

  const [search, setSearch] = useState("");
  const [filterGame, setFilterGame] = useState("");

  // 🔐 AUTH
  const register = () => {
    if (!email || !password) {
      alert("Заполни поля");
      return;
    }
    setUser({ email });
    alert("Аккаунт создан");
  };

  const login = () => {
    if (!email || !password) {
      alert("Заполни поля");
      return;
    }
    setUser({ email });
    alert("Вход выполнен");
  };

  const logout = () => {
    setUser(null);
  };

  // ➕ ДОБАВЛЕНИЕ ТОВАРА
  const addProduct = () => {
    if (!user) {
      alert("Сначала войди в аккаунт");
      return;
    }

    if (!title || !price || !game) {
      alert("Заполни все поля");
      return;
    }

    const newProduct = {
      id: Date.now(),
      title,
      price,
      game
    };

    setProducts([...products, newProduct]);

    setTitle("");
    setPrice("");
    setGame("");

    alert("Товар добавлен");
  };

  // 🔍 ФИЛЬТР
  const filteredProducts = products.filter((item) => {
    return (
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (filterGame === "" || item.game === filterGame)
    );
  });

  return (
    <div style={{ fontFamily: "Arial" }}>

      {/* NAV */}
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        borderBottom: "1px solid #ddd"
      }}>
        <h2>🎮 GameMarket</h2>

        <div>
          <button onClick={() => setPage("home")}>Главная</button>
          <button onClick={() => setPage("market")}>Маркет</button>
          <button onClick={() => setPage("add")}>➕ Добавить</button>
          <button onClick={() => setPage("login")}>Вход</button>
          <button onClick={() => setPage("register")}>Регистрация</button>

          {user && (
            <button onClick={logout} style={{ marginLeft: "10px" }}>
              Выйти
            </button>
          )}
        </div>
      </header>

      <main style={{ padding: "30px", maxWidth: "1200px", margin: "0 auto" }}>

        {/* HOME */}
        {page === "home" && (
          <div>
            <h1>🎮 GameMarket</h1>
            <p>Маркетплейс игровых товаров</p>

            {user ? (
              <p>👤 Вы вошли как: {user.email}</p>
            ) : (
              <p>Войдите или зарегистрируйтесь</p>
            )}
          </div>
        )}

        {/* MARKET */}
        {page === "market" && (
          <div>
            <h2>🛒 Маркет</h2>

            {/* ПОИСК + ФИЛЬТР */}
            <div style={{ marginBottom: "15px" }}>
              <input
                placeholder="Поиск..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <select
                value={filterGame}
                onChange={(e) => setFilterGame(e.target.value)}
                style={{ marginLeft: "10px" }}
              >
                <option value="">Все игры</option>
                <option value="CS2">CS2</option>
                <option value="Fortnite">Fortnite</option>
                <option value="Steam">Steam</option>
                <option value="Valorant">Valorant</option>
              </select>
            </div>

            {/* ТОВАРЫ */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "10px"
            }}>
              {filteredProducts.map((item) => (
                <div key={item.id} style={{
                  border: "1px solid #ddd",
                  padding: "10px",
                  borderRadius: "8px"
                }}>
                  <h3>{item.title}</h3>
                  <p>🎮 {item.game}</p>
                  <b>💰 {item.price}</b>
                  <br />
                  <button style={{ marginTop: "8px" }}>
                    Купить
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ADD */}
        {page === "add" && (
          <div>
            <h2>➕ Добавить товар</h2>

            {!user && <p>⚠ Нужно войти</p>}

            <input
              placeholder="Название"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <br /><br />

            <input
              placeholder="Цена"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
            <br /><br />

            <input
              placeholder="Игра"
              value={game}
              onChange={(e) => setGame(e.target.value)}
            />
            <br /><br />

            <button onClick={addProduct}>Добавить</button>
          </div>
        )}

        {/* LOGIN */}
        {page === "login" && (
          <div>
            <h2>Вход</h2>

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <br /><br />

            <input
              placeholder="Пароль"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <br /><br />

            <button onClick={login}>Войти</button>
          </div>
        )}

        {/* REGISTER */}
        {page === "register" && (
          <div>
            <h2>Регистрация</h2>

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <br /><br />

            <input
              placeholder="Пароль"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <br /><br />

            <button onClick={register}>Создать аккаунт</button>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;