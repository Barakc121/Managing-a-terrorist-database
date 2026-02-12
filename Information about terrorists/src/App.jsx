import { useState } from 'react'
import './App.css'
import Header from './component/header/header'
import Terrorists from './component/Terrorists/terrorists'
import { data } from './component/Terrorists/data'
import Search from './component/search/search'

function App() {
  const [terrorists, setTerrorists] = useState(data)

  
 console.log(terrorists)

  return (
    <>
    <h1>Theeat Actor Database</h1>
    <Header />
    <Terrorists terrorists={terrorists}/>
    <Search name={name}/>





    </>
  )
}

export default App
