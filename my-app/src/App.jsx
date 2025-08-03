import './App.css'
import { Route, Router ,Link, Routes} from 'react-router-dom'
import  LandingPage  from './LandingPage'
import LandingPage2 from './LandingPage2'
function App() {

  return (
    <>
     
         
    <Routes>
      <Route path="/"  element={<LandingPage />} />
      <Route path="/buy" element={<LandingPage2 />} />
   </Routes>
    </>
  )
}

export default App
