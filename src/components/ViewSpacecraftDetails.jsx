import styles from './styles/Button.module.css';

import { Link } from 'react-router-dom';
import { usePagesHistoryContext } from '../context/HistoryContext';

function ViewSpacecraftDetails({ id }) {
  const { handleLinkClick } = usePagesHistoryContext();
  const path = `/spacecrafts/${id}`;

  return (
    <Link
      onClick={() => handleLinkClick(path)}
      to={path}
      className={styles.button}
    >
      View Details
    </Link>
  );
}

export default ViewSpacecraftDetails;
