import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Profile() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem('token')
    
    if (!token) {
      navigate('/login')
      return
    }

    fetch('http://127.0.0.1:5000/auth/profile', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setUser(data))
      .catch(() => navigate('/login'))
  }, [])

  if (!user) return <p>Carregando...</p>

  return (
    <div>
      <h2>Perfil</h2>
      <p>ID: {user.id}</p>
      <p>Usuário: {user.username}</p>
      <p>Email: {user.email}</p>
      <button onClick={() => {
        localStorage.removeItem('token')
        navigate('/login')
      }}>Sair</button>
    </div>
  )
}

export default Profile
