import React, { useState, useEffect } from 'react'
import gabaritos from '../data/gabaritos'

function generateFromKeywords(text){
  // simple simulated generator: extract nouns-ish words and craft a short answer
  if(!text) return ''
  const words = text.split(/\s+/).filter(w=>w.length>3)
  const top = words.slice(0,6).join(' ')
  return `Resposta objetiva: Sobre ${top}. Em resumo: ${top} — explique ponto principal em 2 frases.`
}

export default function Assistant({ user }){
  const [query, setQuery] = useState('')
  const [answer, setAnswer] = useState('')
  const [lista, setLista] = useState([])

  useEffect(()=>{
    // show available questions automatically after login
    setLista(gabaritos.map((g,i)=>({ id:i, title: g.title })))
  },[])

  function handleGenerate(){
    // try find in gabaritos
    const found = gabaritos.find(g => g.title.toLowerCase().includes(query.toLowerCase()) || g.keywords.some(k=>query.toLowerCase().includes(k)))
    if(found){
      setAnswer(found.answer)
      // save to history
      saveHistory(query, found.answer)
      return
    }
    // else generate
    const gen = generateFromKeywords(query)
    setAnswer(gen)
    saveHistory(query, gen)
  }

  function saveHistory(q,a){
    const key = `chatex_history_${user.ra}`
    const all = JSON.parse(localStorage.getItem(key) || '[]')
    all.unshift({ q, a, t: Date.now() })
    localStorage.setItem(key, JSON.stringify(all.slice(0,50)))
  }

  function copyAnswer(){
    navigator.clipboard.writeText(answer || '').then(()=> alert('Resposta copiada!'))
  }

  function openQuestion(q){
    setQuery(q)
    // auto-generate
    setTimeout(()=> handleGenerate(), 200)
  }

  return (
    <div className='assistant'>
      <section className='panel'>
        <h3>Atividades disponíveis</h3>
        <div className='list'>
          {lista.map(item=>(
            <button key={item.id} className='list-item' onClick={()=>openQuestion(item.title)}>
              {item.title}
            </button>
          ))}
        </div>
      </section>

      <section className='panel'>
        <h3>Gerador de Respostas</h3>
        <textarea placeholder='Cole o enunciado aqui...' value={query} onChange={e=>setQuery(e.target.value)} rows={6} />
        <div className='actions'>
          <button className='btn' onClick={handleGenerate}>Gerar Resposta</button>
          <button className='btn' onClick={copyAnswer}>Copiar Resposta</button>
        </div>
        <div className='answer'>
          <h4>Resposta</h4>
          <pre>{answer}</pre>
        </div>
      </section>
    </div>
  )
}
