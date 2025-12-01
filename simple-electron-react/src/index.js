import { createRoot } from 'react-dom/client'
import App from './components/App'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'

// Since we are using HtmlWebpackPlugin WITHOUT a template, we should create our own root node in the body element before rendering into it
let rootElement = document.createElement('div')
rootElement.id = 'root'
document.body.appendChild(rootElement)

const root = createRoot(rootElement)
// Now we can render our application into it
root.render(<App />)