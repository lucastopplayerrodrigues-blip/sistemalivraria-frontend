import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Books from './pages/Books.jsx'
import BookDetails from './pages/BookDetails.jsx'
import Authors from './pages/Authors.jsx'
import Account from './pages/Account.jsx'
import Cart from './pages/Cart.jsx'
import Categoria from './pages/Categoria.jsx'
import Email from './pages/Email.jsx'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />

        <main className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/livros" element={<Books />} />
            <Route path="/livros/:id" element={<BookDetails />} />
            <Route path="/autores" element={<Authors />} />
            <Route path="/conta" element={<Account />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/categoria" element={<Categoria />} />
            <Route path="/email" element={<Email />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
