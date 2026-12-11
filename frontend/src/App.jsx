import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/client/HomePage'
import LoginPage from './pages/client/LoginPage'
import ProfilePage from './pages/client/ProfilePage'

const App = () => {
  return (
    <div className="bg-[url('./src/assets/bgImage.svg')] bg-contain">
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/profile" element={<ProfilePage/>}/>
      </Routes>
    </div>
  )
}

export default App
