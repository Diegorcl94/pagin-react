import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
export default function RouterView(){
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  )
}