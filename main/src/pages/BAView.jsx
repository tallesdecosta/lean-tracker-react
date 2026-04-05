import './App.css'
import logo from './assets/logo.png'
import logoWhite from './assets/logo-white.png'
import { BrowserRouter } from 'react-router-dom'

function App() {

  return (
    <>
      <div id='body'>

        <header>
          <img src={logo} alt="Company Logo" />
          <nav>
            <ol>
              <li>
                BA Overview
              </li>
              <li>Projects</li>
            </ol>
            
          </nav>
          <img src={logo} alt="Company Logo" />
        </header>

        <main>

        </main>

      </div>
    </>
  )
}

export default App
