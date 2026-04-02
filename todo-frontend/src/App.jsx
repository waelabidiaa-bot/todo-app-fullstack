import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './componenets/Navbar';
import Footer from './componenets/Footer';
import Home from './pages/Home';
import LoginForm from './pages/Login';
import Register from './pages/Register';
import TodoList from './pages/Todo';
import Contact from './pages/Contact';
import ProtectedRoute from './componenets/ProtectedRoute';
import './App.css';


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className='app'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<Register />} />
          <Route 
            path="/todos" 
            element={
              <ProtectedRoute>
                <TodoList />
              </ProtectedRoute>
            } 
          />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;