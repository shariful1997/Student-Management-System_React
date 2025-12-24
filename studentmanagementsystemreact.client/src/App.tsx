import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Footer from './components/Footer'
import List from './components/List'
import Create from './components/Create'
import Edit from './components/Edit'

function App() {
  return (
      <>
          <Navbar></Navbar>
          <Routes>
              <Route path="/" element={<Home></Home>} />
              <Route path="/List" element={<List></List>} />
              <Route path="/List/add" element={<Create></Create>} />
              <Route path="/List/edit/:id" element={<Edit></Edit>} />
          </Routes>
          <Footer></Footer>
    </>
  )
}

export default App
