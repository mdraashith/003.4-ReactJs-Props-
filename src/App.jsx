import { useState } from 'react'
import './App.css'
import Child from './Components/Child';
import Grand from './Components/Grand';

function App() {
  const std={
    name:"Raashith",
    age:20
  };

  return (
    <>
    <Child std={std}/>
    </>
  )
}

export default App
