import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import Login from './pages/Login.jsx';
import AuthProvider from './Context/AuthContext.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import { BrowserRouter, Route, Routes } from 'react-router-dom';


ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
    
        <Route
  path="/*"
  element={
    <PrivateRoute>
      <App />
    </PrivateRoute>
  }
/>
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);
