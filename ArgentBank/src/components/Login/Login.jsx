import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { login, fetchProfile } from '../../store/slices/authSlice'

function Login() {
  const rememberedCredentials = useSelector(state => state.auth.rememberedCredentials)
  const [email, setEmail] = useState(rememberedCredentials?.email || '')
  const [password, setPassword] = useState(rememberedCredentials?.password || '')
  const [rememberMeChecked, setRememberMeChecked] = useState(!!rememberedCredentials)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const authStatus = useSelector(state => state.auth.status)
  const authError = useSelector(state => state.auth.error)

  useEffect(() => {
    if (rememberedCredentials) {
      setEmail(rememberedCredentials.email || '')
      setPassword(rememberedCredentials.password || '')
      setRememberMeChecked(true)
    }
  }, [rememberedCredentials])

  async function handleSubmit(e) {
    e.preventDefault()
    const res = await dispatch(login({ email, password, rememberMe: rememberMeChecked }))
    if (res.meta.requestStatus === 'fulfilled') {
      await dispatch(fetchProfile())
      navigate('/profile')
    }
  }

  const loading = authStatus === 'loading'

  return (
    <main className="main bg-dark">
      <section className="sign-in-content">
        <i className="fa fa-user-circle sign-in-icon"></i>
        <h1>Sign In</h1>
        <form onSubmit={handleSubmit}>
          <div className="input-wrapper">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
            />
          </div>
          <div className="input-wrapper">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          <div className="input-remember">
            <input
              type="checkbox"
              id="remember-me"
              checked={rememberMeChecked}
              onChange={(e) => setRememberMeChecked(e.target.checked)}
            />
            <label htmlFor="remember-me">Remember me</label>
          </div>

          {authError ? <p style={{ color: '#e74c3c', marginTop: 8 }}>{authError}</p> : null}

          <button className="sign-in-button" type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default Login