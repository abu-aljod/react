import styles from "./App.module.css";

// Methods
import { RouterProvider } from 'react-router-dom';

// Router
import router from './routes/router'

function App ()
{
  return (
    // Provide a router for the router element
    <RouterProvider router={router} /> 
  );
}

export default App;
