import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import { Products } from './Products'
import  Header  from './Header'

function App() {
  const [count, setCount] = useState(0)

  return (
       <BrowserRouter>
          <Header/>
    <Routes>
        <Route 
        path="/products"
        element={ <Products
         count={count}
         setCount={setCount}
        />
    }
        />
    </Routes>
    </BrowserRouter>
  )
}

export default App
