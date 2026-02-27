import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Profile() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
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
      .then(res => {
        if (!res.ok) throw new Error('Token inválido')
        return res.json()
      })
      .then(data => {
        setUser(data)
        setLoading(false)
      })
      .catch(() => {
        setError('Sessão expirada')
        setTimeout(() => {
          localStorage.removeItem('token')
          navigate('/login')
        }, 2000)
      })
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  if (loading) {
    return (
      <div className="profile-container">
        <div className="profile-card">
          <p style={{ textAlign: 'center', color: 'var(--gray-600)' }}>
            Carregando...
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="profile-container">
        <div className="alert alert-danger">
          {error}
        </div>
      </div>
    )
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {user.username[0].toUpperCase()}
          </div>
          <h2 className="form-title">Perfil</h2>
        </div>

        <div className="info-item">
          <span className="info-label">ID:</span>
          <span className="info-value">{user.id}</span>
        </div>

        <div className="info-item">
          <span className="info-label">Usuário:</span>
          <span className="info-value">{user.username}</span>
        </div>

        <div className="info-item">
          <span className="info-label">Email:</span>
          <span className="info-value">{user.email}</span>
        </div>

        <button onClick={handleLogout} className="btn-secondary">
          Sair
        </button>
      </div>
    </div>
  )
}

export default Profile
