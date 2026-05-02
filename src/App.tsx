import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Counter from './pages/pageone'
import Calc from './pages/calculator'
import Todo from './pages/todolist'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter><Routes>
        <Route path="/counter" element={<Counter/>}/>
        <Route path="/calculator" element={<Calc/>}/>
        <Route path="/todo" element={<Todo/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
