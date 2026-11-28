import styles from './styles/Button.module.css'

import { useSpaceDataContext } from '../context/SpaceDataContext';
import { useState } from 'react';

import ErrorRedirect from './ErrorRedirect'

function DestroyButton ({ id }) {

    const [ hasError, setHasError ] = useState(false);
 
    const { destroySpacecraft } = useSpaceDataContext();

    const destroy = async () => {
        setHasError(false)

        const success = await destroySpacecraft(id);
        if (!success) {
            setHasError(true)
        }
        return success.data;
    }

    if (hasError) {
        return <ErrorRedirect location="/spacecrafts" />;
    }

  return (
    <button className={styles.button} onClick={destroy}>
        Destroy
    </button>
  )
}

export default DestroyButton;