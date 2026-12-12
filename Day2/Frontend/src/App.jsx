import { useState } from 'react'
import './App.css'
import axios from 'axios'
import {useEffect} from 'react'

function App() {
  const [Ninis, setNinis] = useState([])

  useEffect(()=>{
    axios.get('/api/ninis')
    .then((response)=>{
      setNinis(response.data)
    })
    .catch((error)=>{
      console.log(error)
    })
  })

  return (
    <>
      <section id="center">
        <h1>Main hu konn ??</h1>
        <p>Ninis: {Ninis.length}</p>

      {
        Ninis.map((nini,index)=>(
          <div key={nini.id}>
            <h3>{nini.title}</h3>
            <p>{nini.content}...</p>
          </div>
        ))
      }

      </section>
    </>
  )
}

export default App
