import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProfile, updateProfile } from '../../store/slices/authSlice'

function Profile() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { isAuthenticated, user, status, error } = useSelector(state => state.auth)
  const [isEditing, setIsEditing] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/')
      return
    }
    if (!user && status !== 'loading') {
      dispatch(fetchProfile())
    }
  }, [isAuthenticated, user, status, dispatch, navigate])

  useEffect(() => {
    setFirstName(user?.firstName || '')
    setLastName(user?.lastName || '')
  }, [user])

  async function onSubmitEdit(e) {
    e.preventDefault()
    const res = await dispatch(updateProfile({ firstName, lastName }))
    if (res.meta.requestStatus === 'fulfilled') {
      setIsEditing(false)
    }
  }

  return (
    <main className="main bg-dark">
      <div className="header">
        {status === 'loading' ? (
          <h1>Chargement...</h1>
        ) : error ? (
          <h1 style={{ color: '#e74c3c' }}>{error}</h1>
        ) : (
          <h1>Welcome back<br />{user?.firstName} {user?.lastName}!</h1>
        )}
        {!isEditing ? (
          <button className="edit-button" onClick={() => setIsEditing(true)}>Edit Name</button>
        ) : null}
      </div>

      {isEditing ? (
        <form onSubmit={onSubmitEdit} style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 24 }}>
          <div className="input-wrapper">
            <label htmlFor="firstName" className="sr-only">First Name</label>
            <input id="firstName" type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First name" />
          </div>
          <div className="input-wrapper">
            <label htmlFor="lastName" className="sr-only">Last Name</label>
            <input id="lastName" type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last name" />
          </div>
          <button className="edit-button" type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Saving...' : 'Save'}
          </button>
          <button className="edit-button" type="button" onClick={() => { setIsEditing(false); setFirstName(user?.firstName || ''); setLastName(user?.lastName || ''); }}>
            Cancel
          </button>
        </form>
      ) : null}

      <h2 className="sr-only">Accounts</h2>
      <section className="account">
        <div className="account-content-wrapper">
          <h3 className="account-title">Argent Bank Checking (x8349)</h3>
          <p className="account-amount">$2,082.79</p>
          <p className="account-amount-description">Available Balance</p>
        </div>
        <div className="account-content-wrapper cta">
          <button className="transaction-button">View transactions</button>
        </div>
      </section>

      <section className="account">
        <div className="account-content-wrapper">
          <h3 className="account-title">Argent Bank Savings (x6712)</h3>
          <p className="account-amount">$10,928.42</p>
          <p className="account-amount-description">Available Balance</p>
        </div>
        <div className="account-content-wrapper cta">
          <button className="transaction-button">View transactions</button>
        </div>
      </section>

      <section className="account">
        <div className="account-content-wrapper">
          <h3 className="account-title">Argent Bank Credit Card (x8349)</h3>
          <p className="account-amount">$184.30</p>
          <p className="account-amount-description">Current Balance</p>
        </div>
        <div className="account-content-wrapper cta">
          <button className="transaction-button">View transactions</button>
        </div>
      </section>
    </main>
  )
}
export default Profile