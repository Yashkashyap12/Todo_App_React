import React from 'react'
import Todo from './components/Todo'

import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
const App = () => {
  return (
    <div className='bg-neutral-900 text-white grid py-2 min-h-screen'>
      <Todo />

    </div>
  )
}

export default App