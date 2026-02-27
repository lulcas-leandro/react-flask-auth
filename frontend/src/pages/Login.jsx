import { useState } from "react"
import { useNavigate, Link } from 'react-router-dom'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const response = await fetch('http://127.0.0.1:5000/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json'},
                body: JSON.stringify({ email, password})
            })

            const data = await response.json()
            
            if (data.token) {
                localStorage.setItem('token', data.token)
                navigate('/profile')
            } else {
                setError(data.message || 'Erro ao fazer login')
            }
        } catch (err) {
            setError('Erro de conexão com o servidor')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-split">
            <div className="auth-left">
                <div className="brand-logo">RA</div>
                <h1 className="brand-title">React Auth</h1>
                <p className="brand-subtitle">Sistema de autenticação moderno</p>
            </div>
            
            <div className="auth-right">
                <div className="auth-form-container">
                    <div className="form-header">
                        <h2 className="form-title">Entrar na conta</h2>
                        <p className="form-subtitle">Acesse sua conta</p>
                    </div>

                    {error && (
                        <div className="alert alert-danger">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-control"
                                placeholder="seu@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Senha</label>
                            <input
                                type="password"
                                className="form-control"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="btn-primary"
                            disabled={loading}
                        >
                            {loading ? 'Entrando...' : 'Entrar'}
                        </button>
                    </form>

                    <div className="text-center">
                        <p>Não tem uma conta? <Link to="/register">Cadastre-se</Link></p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
