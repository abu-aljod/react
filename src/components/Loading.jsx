import styles from './styles/Loading.module.css'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

function Loading () {
    return (
        <div className={styles.loading}>    
         <Stack direction="row" spacing={2}>
            <Button 
                loading
                variant="outlined" 
                loadingPosition="end"
                 sx={{
                fontSize: '1.25rem',
                padding: '12px 28px',
                color: '#ffffff',
                borderColor: '#1c2092',
                '&.Mui-disabled': {
                    color: '#ffffff',
                    borderColor: '#1c2092',
                },
                }}
            >
                Loading
            </Button>
         </Stack>
        </div>
    )
}

export default Loading;