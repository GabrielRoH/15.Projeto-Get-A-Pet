import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// Components
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Container from './components/layout/Container'
import Message from './components/layout/Message'

// Pages Genericas
import Home from './components/pages/Home';

// Pages Auth
import Login from './components/pages/Auth/Login';
import Register from './components/pages/Auth/Register';

// Pages User
import Profile from './components/pages/User/Profile'

// Pages Pets
import MyPets from './components/pages/Pets/MyPets'
import AddPet from './components/pages/Pets/AddPet'
import EditPet from './components/pages/Pets/EditPet'
import MyAdoptions from './components/pages/Pets/MyAdoptions'

// Context 
import { UserProvider } from './context/UserContext';
import PetDetails from './components/pages/Pets/PetDetails'

function App() {
  return (
    <Router>
      <UserProvider>
        <Navbar />
        <Container>
          <Routes>
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='/user/profile' element={<Profile />} />
            <Route path='/pet/mypets' element={<MyPets />} />
            <Route path='/pet/add' element={<AddPet />} />
            <Route path='/pet/edit/:id' element={<EditPet />} />
            <Route path='/pet/:id' element={<PetDetails />} />
            <Route path='/pet/myadoptions' element={<MyAdoptions />} />
            <Route path='/' element={<Home />} />
          </Routes>
          <Message />
        </Container>
        <Footer />
      </UserProvider>
    </Router >
  );
}

export default App;
