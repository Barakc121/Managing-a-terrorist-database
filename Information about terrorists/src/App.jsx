import { useState } from 'react'
import './App.css'
import Header from './component/header/header'
import Terrorists from './component/Terrorists/terrorists'
import { data } from './component/Terrorists/data'
import Search from './component/search/search'

function App() {
  const [terrorists, setTerrorists] = useState(data)

  const [value, setValue] = useState("");
 console.log(value)


  return (
    <>
    <h1>Theeat Actor Database</h1>
    <Header  setValue={setValue}/>
    <Terrorists  terrorists={terrorists}/>
    <Search  filter={value}/>





    </>
  )
}

export default App
