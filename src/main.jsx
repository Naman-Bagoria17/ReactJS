import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'// React split its APIs, and createRoot specifically lives in the client side rendering API, not the core DOM package. createRoot is not exported from react-dom. 
import App from './App.jsx'
// import './index.css'
import './style.css'
import { BrowserRouter } from 'react-router-dom'
import UserContext from './context/UserContext.jsx'

// jo maine App() export kiya that vo yaha main.jsx me import kr liya. Aur ye main.jsx se jayega root ke andar jo ki maine index.html me bnaya tha. So whatever App() is returning vo mujhe front end pe dikhega.
createRoot(document.getElementById('root')).render(
    <UserContext>
        <App></App>
    </UserContext>
    // <BrowserRouter>
    //     <App/> 
    // </BrowserRouter>
    // <App />
)
