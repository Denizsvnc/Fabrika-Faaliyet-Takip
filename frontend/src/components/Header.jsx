import "./header.css";
function Header() {
  return (
    <header className="header">
      <div className="header__brand">
        <img className="header__badge" src="../../public/logo.webp" alt="" />
        <div>
          <h1 className="header__title">Fabrika Faaliyet Takip</h1>
          <p className="header__subtitle">Üretim ve duruş kayıtları</p>
        </div>
      </div>
    </header>
  )
}

export default Header