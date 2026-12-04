import logo from './logo.svg'
import './App.css'
import Mensagem from './Mensagem'
import Button from './components/Button'

function App() {
    return (
        <div className="App">
            <header className="App-header">
                <img src={logo} className="App-logo" alt="logo" />
                <p>
                    Edit <code>src/App.js</code> and save to reload.
                </p>
                <a className="App-link" href="https://reactjs.org" target="_blank" rel="noopener noreferrer">
                    Learn React App
                </a>
                <a className="App-link" href="/sobre_mim">
                    Sobre mim
                </a>
                <Mensagem />
                <Button title="Clique Aqui" />
            </header>
        </div>
    )
}

export default App
