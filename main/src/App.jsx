import './App.css'
import logo from './assets/logo.png'
import logoWhite from './assets/logo-white.png'
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom'
import Projects from './pages/projects/Projects'

const Overview = () => <div><h1>Página de Overview</h1><p>Dados da visão geral.</p></div>;

function App() {

  return (
    <BrowserRouter>
      <div id='body'>
        <header>
          <img src={logo} alt="Company Logo" />
          <nav>
            <ol>
              <li>
                <Link to='/overview'>Overview</Link>
              </li>
              <li>
                <Link to='/projects'>Projects</Link>
              </li>
            </ol>
          </nav>
          <img src={logo} alt="Company Logo" />
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
