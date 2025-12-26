import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCoffee, faHouse, faSpinner } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

import Flexbox from './Components/Flexbox'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Flexbox/>
    </>
  )
}

export default App
