import { Outlet, Link } from 'react-router-dom'

function Layout() {

  return (

    <div className='app-container'>

      {/* NAVBAR */}

      <nav className='navbar-custom'>

        <Link
          to='/'
          className='logo'
        >
          🍿 Movie Manager
        </Link>

        <Link
          to='/add'
          className='add-btn'
        >
          + Thêm phim
        </Link>

      </nav>

      {/* CONTENT */}

      <Outlet />

    </div>
  )
}

export default Layout