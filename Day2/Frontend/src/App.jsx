import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { div } from 'framer-motion/client'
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
