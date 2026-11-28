import styles from './styles/Spacecrafts.module.css'

import { useSpaceDataContext } from '../context/SpaceDataContext'
import { usePagesHistoryContext } from '../context/HistoryContext'
import { Link } from 'react-router-dom'

import Loading from '../components/Loading'
import DestroyButton from '../components/DestroyButton'
import ErrorRedirect from '../components/ErrorRedirect'
import ViewSpacecraftDetails from '../components/ViewSpacecraftDetails'
import DestroyAllSpacecrafts from '../components/DestroyAllSpacecrafts'

function Spacecrafts() {
  const { isLoading, spacecrafts, error } = useSpaceDataContext();
  const { handleLinkClick } = usePagesHistoryContext();

  let buildFormPath = '/spacecrafts/buildSpacecraft';

  // While loading display the loading div
  if (isLoading) return <Loading />;

  return (

    <div className={styles.spacecrafts}>
      {/* Display all Spacecrafts */}
      {error ? <ErrorRedirect location="/" /> : null}
      <div className={styles.spacecrafts__buttons}>
        <Link 
        to={buildFormPath}
        onClick={() => handleLinkClick(buildFormPath)}
        className={styles.button}>
          Build Spacecraft
        </Link>
        <DestroyAllSpacecrafts />
      </div>
      {
        spacecrafts.map(spacecraft => (
          <div key={spacecraft.id} className={styles.spacecraft}>
            {spacecraft.pictureUrl ? 
              <div className={styles.spacecraft__img}>
                <img src={spacecraft.pictureUrl} alt={`${spacecraft.name} Spacecraft`} />
              </div> : <div className={styles.spacecraft__img}>🚀</div>
            }

            <div className={styles.spacecraft__infoCont}>
              <p className={styles.spacecraft__info}>Name: {spacecraft.name}</p>
              <p className={styles.spacecraft__info}>Capacity: {spacecraft.capacity}</p>
            </div>
            
            <div className={styles.spacecraft__buttons}>
              <DestroyButton id={spacecraft.id} />
              <ViewSpacecraftDetails id={spacecraft.id}/>
            </div>
          </div>
        ))
      }
    </div>
  )
}

export default Spacecrafts