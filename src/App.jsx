import { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BottomNavigation from "./components/BottomNavigation";
import TransferMoney from "./pages/TransferMoney";
import MainLayout from "./components/MainLayout";
import ScrollToTop from "./components/ScrollToTop";

const Auth = lazy(() => import("./pages/Auth"));
const Home = lazy(() => import("./pages/Home"));
const Payment = lazy(() => import("./pages/Payment"));

const PageLoader = () => (
  <div className="h-screen w-screen bg-[#457ae2] flex flex-col items-center justify-center">
    <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
    <p className="text-white mt-4 font-medium animate-pulse">Cargando...</p>
  </div>
);

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Auth />} />
          <Route
            path="/home"
            element={
              <MainLayout>
                <Home />
              </MainLayout>
            }
          />
          <Route
            path="/transfer"
            element={
              <MainLayout>
                <TransferMoney />
              </MainLayout>
            }
          />
          <Route
            path="/transfer/pay"
            element={
              <MainLayout>
                <Payment />
              </MainLayout>
            }
          />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
