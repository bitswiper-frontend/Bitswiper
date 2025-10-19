import React, { useEffect } from "react";
import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";
import Header from "./Components/Common/header";
import Landing from "./Components/landing";
import Home from "./Components/Home/index";
import About from "./Components/Pages/aboutus";
import Contact from "./Components/Pages/contactus";
import ProductShop from "./Components/Shop/productshop";
import Footer from "./Components/Common/footer";
import PrivacyPolicy from "./Components/Pages/privacy";

// Layout Component
function Layout({ children }) {
  const location = useLocation();
  const hideLayout = location.pathname === "/"; // Hide header/footer on Landing

  return (
    <>
      {!hideLayout && <Header />}
      {children}
      {!hideLayout && <Footer />}
    </>
  );
}

// Protected Route Logic Wrapper
function ProtectedRoute({ children }) {
  const navigate = useNavigate();

  useEffect(() => {
    const isVerified = sessionStorage.getItem("ageVerified");
    if (!isVerified) {
      navigate("/"); // redirect to landing if not verified
    }
  }, [navigate]);

  return children;
}

// Main App Component
function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="/about"
            element={
              <ProtectedRoute>
                <About />
              </ProtectedRoute>
            }
          />
          <Route
            path="/shop"
            element={
              <ProtectedRoute>
                <ProductShop />
              </ProtectedRoute>
            }
          />
          <Route
            path="/beer/:slug"
            element={
              <ProtectedRoute>
                <ProductShop />
              </ProtectedRoute>
            }
          />
          <Route
            path="/contact"
            element={
              <ProtectedRoute>
                <Contact />
              </ProtectedRoute>
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <ProtectedRoute>
                <PrivacyPolicy />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
