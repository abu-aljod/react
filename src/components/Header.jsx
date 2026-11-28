import styles from './styles/Header.module.css'

import NavBar from './NavBar'
import NavigateBackButton from './NavigateBackButton';
import NavigateForwardButton from './NavigateForwardButton';

function Header() {
  return (
    // The header that will always be displayed
    <header className={styles.header}>
        <h1 className={styles.header__h1}><i>Space Travel</i></h1>

        {/* buttons for the use so they could navigate back or forward */}
        <div className={styles.header__buttons}>
            <NavigateBackButton />
            <NavigateForwardButton />
        </div>

        {/* This the navbar element so the use could navigate from a page to another */}
        <NavBar />
    </header>
  )
}

export default Header;