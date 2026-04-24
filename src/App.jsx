import React from 'react'
import Sidebar from './Componenets/Sidebar/Sidebar'
import Main from './Componenets/Main/Main'

const App = () => {
  return (
    <div style={{display: 'flex'}}>
      <Sidebar/>
      <Main/>
    </div>
  )
}

export default App