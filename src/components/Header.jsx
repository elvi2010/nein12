export default function Header({ setPage, user, logout }) {
  return (
    <div className="header">
      <h2>🎮 GameMarket</h2>

      <div>
        <button onClick={() => setPage("home")}>Главная</button>
        <button onClick={() => setPage("market")}>Маркет</button>
        <button onClick={() => setPage("login")}>Вход</button>
        <button onClick={() => setPage("register")}>Регистрация</button>

        {user && (
          <button onClick={logout}>Выйти</button>
        )}
      </div>
    </div>
  );
} 
