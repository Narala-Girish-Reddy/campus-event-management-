import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Events from './pages/Events';
import EventDetails from './pages/EventDetails';
import MyRegistrations from './pages/MyRegistrations';
import CreateEvent from './pages/CreateEvent';
import MyEvents from './pages/MyEvents';
import Participants from './pages/Participants';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/events' element={<Events />} />
        <Route path="/events/:eventId" element={<EventDetails />} />
        <Route path="/my-registrations" element={
          <ProtectedRoute roles={['student']}>
            <MyRegistrations />
          </ProtectedRoute>
        } 
        />
        <Route path="/create-event" element={
          <ProtectedRoute roles={['organizer','admin']}>
            <CreateEvent />
          </ProtectedRoute>
        } 
        />
        <Route path="/my-events" element={
          <ProtectedRoute roles={['organizer','admin']}>
            <MyEvents />
          </ProtectedRoute>
        } />
        <Route path="/events/:eventId/edit" element={
          <ProtectedRoute roles={['organizer','admin']}>
            <CreateEvent />
          </ProtectedRoute>
        } />
        <Route path="/events/:eventId/participants" element={
          <ProtectedRoute roles={['organizer','admin']}>
            <Participants />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
