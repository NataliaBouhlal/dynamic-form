import { useState } from 'react'

import './App.css'
import DynamicForm from './components/DynamicForm/DynamicForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app-container">
      <h1 className="app-title">Dynamic Form</h1>
      <DynamicForm />
    </div>
  )
}

export default App
