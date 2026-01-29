import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Transactions from './pages/Transactions';
import Layout from './Layout';

// Proteksi Route
const Protected = ({ children }) => {
  return localStorage.getItem('token') ? <Layout>{children}</Layout> : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/transactions" element={<Protected><Transactions /></Protected>} />
        {/* Tambahkan route Categories dan Products di sini dengan pola yang sama */}
        <Route path="/" element={<Navigate to="/transactions" />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
