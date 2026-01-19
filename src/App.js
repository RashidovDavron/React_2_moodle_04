import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import "bootstrap/dist/css/bootstrap.min.css"
import WelcomePage from './pages/WelcomePage/WelcomePage';
import DashboardPage from './pages/DashboardPage/DashboardPage';
import ProductsPage from './pages/ProductsPage/ProductsPage';
import DashboardTemplate from './components/DashboardTemplate/DashboardTemplate';
import Page404 from './pages/404Page/Page404';
import LoginPage from './components/Login/LoginPage';
import { createContext, useState } from 'react';

const LoginContext = createContext({ isLogin: false, setLogin: () => { } });

function App() {
  const [isLogin, setLogin] = useState(false);
  console.log(isLogin);

  return (
    <Router>
      <LoginContext.Provider value={{ isLogin, setLogin }}>
        <Routes>
          <Route path='/' element={<WelcomePage />} />
          <Route path='/login' element={<LoginPage />} />

          {isLogin && <Route path='/dashboard' element={<DashboardTemplate />} >
            <Route path='' element={<DashboardPage />} />
            <Route path='products/*' element={<ProductsPage />} />
          </Route>}
          <Route path="*" element={<Page404 />} />
        </Routes>
      </LoginContext.Provider >
    </Router>

  );
}

export { LoginContext };
export default App;
