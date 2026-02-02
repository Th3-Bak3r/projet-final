import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import Generate from './pages/Generate';
import MyGeneration from './pages/MyGeneration';
import About from './pages/About';
import Login from './pages/Login';
import YtPreview from './pages/YtPreview';
import { AuthProvider } from './context/AuthContext';

export default function App() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <AuthProvider>
            <Toaster position="bottom-right" />
            <Navbar />
            <Routes>
                <Route path='/' element={<HomePage />} />
                <Route path='/generate' element={<Generate />} />
                <Route path='/generate/:id' element={<Generate />} />
                <Route path='/my-generation' element={<MyGeneration />} />
                <Route path='/preview' element={<YtPreview />} />
                <Route path='/about' element={<About />} />
                <Route path='/login' element={<Login />} />
            </Routes>
            <Footer />
        </AuthProvider>
    );
}
