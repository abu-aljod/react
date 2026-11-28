import styles from './styles/Button.module.css'

import { useSpaceDataContext } from "../context/SpaceDataContext"

function DestroyAllSpacecrafts() {

    const { destroySpacecraft, spacecrafts } = useSpaceDataContext();

   const handleDestroyButton = async () => {
        for (const spacecraft of spacecrafts) {
            const response = await destroySpacecraft(spacecraft.id);

            if (!response) {
            alert("Something went wrong. Not able to destroy spacecraft");
            return false;
            }
        }

        return true;
    };

  return (
    <button 
    onClick={handleDestroyButton}
    disabled={spacecrafts.length === 0}
    className={styles.button}>
    Destroy All
    </button>
  )
}

export default DestroyAllSpacecrafts