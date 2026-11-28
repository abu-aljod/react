import styles from './styles/Button.module.css'

import { Link  } from "react-router-dom"
import { usePagesHistoryContext } from '../context/HistoryContext'

function GoBackToSpacecrafts() {

    const { handleLinkClick } = usePagesHistoryContext();

  return (
    <Link 
    onClick={() => handleLinkClick('/spacecrafts')}
    to='/spacecrafts'
    className={styles.button}>
        {'< BACk'}
    </Link>
  )
}

export default GoBackToSpacecrafts;