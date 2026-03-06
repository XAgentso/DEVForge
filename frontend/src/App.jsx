import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gigs from './pages/Gigs';
import Collab from './pages/Collab';
import AIReview from './pages/AIReview';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';

const AppContent = () => {
    const location = useLocation();
    const hideNavbar = location.pathname === '/login' || location.pathname === '/register';
    const hideFooter = hideNavbar || location.pathname === '/collab'; // Hide footer on Collab to preserve 100vh layout

    return (
        <div className="min-h-screen bg-[#fcfcfc] text-slate-900 selection:bg-blue-50 flex flex-col">
            {!hideNavbar && <Navbar />}
            <div className="flex-1">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/gigs" element={<Gigs />} />
                    <Route path="/collab" element={<Collab />} />
                    <Route path="/ai-review" element={<AIReview />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Routes>
            </div>
            {!hideFooter && <Footer />}
        </div>
    );
};

const App = () => {
    return (
        <Router>
            <AppContent />
        </Router>
    );
};

export default App;
