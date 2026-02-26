import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Profile from './pages/Profile'

function App(){
  return(
    <BrowserRouter>
    <div><nav>
      <Link to="/login">Login</Link>
      <Link to="/register">Cadastro</Link>
      <Link to="/profile">Perfil</Link>
      </nav>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register/>} />
        <Route path="/profile" element={<Profile/>} />
      </Routes>
      </div>
    </BrowserRouter>
  )
}
export default App
