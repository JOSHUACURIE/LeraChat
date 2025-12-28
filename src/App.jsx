import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Main } from './pages/Main';
import Login from './pages/auth/Login';
import Mainflow from './utils/Mainflow';
import Signupflow from './pages/auth/Signupflow';
import { Messages } from './pages/Messages';
function App() {


  return (
    <div className='app-container'>
    <Router>
   
 
    <Routes>
      <Route path='/' element={<Login/>}/>

      <Route path="/form" element={<Mainflow/>}/>
 <Route path='/signup' element={<Signupflow/>}/>
 <Route path='/dashboard' element={<Main/>}/>
 <Route path='/messages' element={<Messages/>}/>

    </Routes>
   
    </Router></div>
  )
}

export default App;
