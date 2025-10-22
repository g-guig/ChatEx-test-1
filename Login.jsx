import React, { useState } from 'react'

export default function Login({ onLogin }){
  const [ra, setRa] = useState('')
  const [senha, setSenha] = useState('')

  function handleSubmit(e){
    e.preventDefault()
    if(!ra) return alert('Informe o R.A.')
    // Simulated login: store RA and timestamp
    onLogin({ ra, nome: `Aluno ${ra}`, loggedAt: Date.now() })
  }

  return (
    <div className='card login-card'>
      <h2>Entrar no ChatEx</h2>
      <form onSubmit={handleSubmit}>
        <label>R.A.</label>
        <input value={ra} onChange={e=>setRa(e.target.value)} placeholder="Ex: 123456" />
        <label>Senha</label>
        <input type="password" value={senha} onChange={e=>setSenha(e.target.value)} placeholder="Senha (não enviada)" />
        <button className='btn' type='submit'>Entrar</button>
      </form>
      <p className='muted'>O R.A. e a senha são usados apenas localmente para organizar seu histórico.</p>
    </div>
  )
}
