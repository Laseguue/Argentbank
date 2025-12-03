import Header from './components/Header/Header.jsx'
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home/Home.jsx' 
import Footer from './components/Footer/Footer.jsx'
import Login from './components/Login/Login.jsx'
import Profile from './components/Profile/Profile.jsx'
import './App.css'
 
export function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/profile' element={<Profile />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App