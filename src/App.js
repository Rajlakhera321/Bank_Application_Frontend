import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import RegistrationSuccessful from './pages/RegistrationSuccessful';
import Redirect from './pages/Redirect';
import Dashboard from './pages/Dashboard';

function App() {

  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Redirect/>
    },
    {
      path: "/login",
      element: <Login/>
    },
    {
      path: "/register",
      element: <Register/>
    },
    {
      path: "/dashboard",
      element: <Dashboard/>
    },
    {
      path: "/successful",
      element: <RegistrationSuccessful />
    },
  ]);

  return (
    <RouterProvider router={routes}></RouterProvider>
  );
}

export default App;
