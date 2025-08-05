import 'bootstrap/dist/css/bootstrap.min.css';
import LoginPage from './features/auth/pages/Login';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import SignupPage from './features/auth/pages/Signup';
import ForgotPasswordPage from './features/auth/pages/ForgotPassword';
import DashboardHome from './features/common/pages/Home';
function App() {
  return (
   <BrowserRouter>
   <Routes>
    <Route path='/' element={<LoginPage/>}></Route>
    <Route path='/login' element={<LoginPage/>}></Route>
    <Route path='/sign-up' element={<SignupPage/>}></Route>
    <Route path='/forgot-password' element={<ForgotPasswordPage></ForgotPasswordPage>}></Route>
    <Route path='/home' element={<DashboardHome/>}></Route>
   </Routes>
   </BrowserRouter>
  );
}
export default App;
