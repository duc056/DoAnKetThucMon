import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './Pages/Layout'
import Home from './Pages/Home'
import AddMovies from './Pages/AddMovies'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='add' element={<AddMovies />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App