import styles from './styles/Spacecraft.module.css';

import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

import { useSpaceDataContext } from '../context/SpaceDataContext';
import Loading from '../components/Loading';
import ErrorRedirect from '../components/ErrorRedirect';

function Spacecraft() {
    const [ spacecraftDetails, setSpacecraftDetails ] = useState(null);
    const [ hasError, setHasError ] = useState(false);

    const { id } = useParams();
    const { getSpacecraft, isLoading } = useSpaceDataContext();

    async function fetchSpacecraftDetails() {
       setHasError(false);
        let response = await getSpacecraft(id);

        if(!response) {
            setHasError(true);
            return false;
        }
        
        setSpacecraftDetails(response); 
    }
    useEffect(() => {
        fetchSpacecraftDetails();
    }, [id])

    if (hasError) return <ErrorRedirect />;
    if (isLoading || !spacecraftDetails) return <Loading />;

  return (
    <div className={styles.spacecraft}>
        <h2 className={styles.spacecraft__h2}>{spacecraftDetails.name}</h2>

        {spacecraftDetails.pictureUrl ? 
        <img className={styles.spacecraft__img} src={spacecraftDetails.pictureUrl} alt='Spacecraft Picture' />
        : <div className={styles.spacecraft__symbol}>🚀</div> }

        <ul className={styles.spacecraft__list}>
            <li className={styles.spacecraft__listItems}>Description: {spacecraftDetails.description}</li>
            <li className={styles.spacecraft__listItems}>Capacity: {spacecraftDetails.capacity}</li>
        </ul>
    </div>
  )
}

export default Spacecraft;