import styles from './styles/NavBar.module.css'

import { NavLink } from "react-router-dom";

import { usePagesHistoryContext } from '../context/HistoryContext';

function NavBar() {

    const { handleLinkClick } = usePagesHistoryContext();

  return (
    <nav className={styles.nav}>
        {   /* Those are the links of the pages that users can access
            they are linked to the router page where each path knows what element to render
        */}
        <NavLink onClick={() => handleLinkClick('/')} to="/">🌍 Home</NavLink>
        <NavLink onClick={() => handleLinkClick('/spacecrafts')} to="/spacecrafts">🚀 Spacecrafts</NavLink>
        <NavLink onClick={() => handleLinkClick('/planets')} to="/planets">🪐 Planets</NavLink>
    </nav>
  )
}

export default NavBar;