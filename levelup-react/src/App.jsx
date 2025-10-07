import Navbar from './components/Navbar'
import RouterView from './router'

export default function App(){
  return (
    <>
      <Navbar />
      <div className="container py-4">
        <RouterView />
      </div>
    </>
  )
}