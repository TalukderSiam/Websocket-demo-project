import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import ChatApp from './pages/ChatApp';
import { useContext } from 'react';
import VoiceCallStatus from './websocket/VoiceCallStatus';

function Protected({ children }) {
  const { user } = useContext(AuthContext);
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    // <BrowserRouter>
    //   <AuthProvider>
    //     <Routes>
    //       <Route path="/login" element={<Login/>}/>
    //       <Route path="/app" element={<Protected><ChatApp/></Protected>} />
    //       <Route path="*" element={<Navigate to="/login" replace />} />
    //     </Routes>
    //   </AuthProvider>
    // </BrowserRouter>
    <div>
      <VoiceCallStatus></VoiceCallStatus>
    </div>
  );
}
