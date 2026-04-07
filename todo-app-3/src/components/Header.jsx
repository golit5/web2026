function Header({ count }) {
  return (
    <header className="header">
      <h1>Галерея изображений</h1>
      <p>Всего изображений: {count}</p>
    </header>
  )
}

export default Header
