import { Link } from "react-router"

const Header = () => {
  return (
    <header className="main_header">
      <Link to='/products' className="c">PRODUCTS</Link>
    </header>
  )
}

export default Header
