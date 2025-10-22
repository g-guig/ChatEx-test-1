import React, { useState, useEffect } from 'react'
import Login from './components/Login'
import Assistant from './components/Assistant'

export default function App(){
  const [user, setUser] = useState(null)

  useEffect(() => {
    const saved = localStorage.getItem('chatex_user')
    if(saved) setUser(JSON.parse(saved))
  }, [])

  function onLogin(userobj){
    localStorage.setItem('chatex_user', JSON.stringify(userobj))
    setUser(userobj)
  }

  function onLogout(){
    localStorage.removeItem('chatex_user')
    setUser(null)
  }

  return (
    <div className='app'>
      <header className='topbar'>
        <div className='brand'>
          <img src="/logo192.png" alt="ChatEx logo" className="logo" />
          <h1>ChatEx</h1>
        </div>
        {user && <div className='user-actions'>
          <span>{user.ra}</span>
          <button className="btn" onClick={onLogout}>Sair</button>
        </div>}
      </header>

      <main className='main'>
        {!user ? <Login onLogin={onLogin}/> : <Assistant user={user}/>}
      </main>

      <footer className='footer'>
        <small>ChatEx — Assistente de estudos (offline). Desenvolvido para uso pessoal.</small>
      </footer>
    </div>
  )
}
