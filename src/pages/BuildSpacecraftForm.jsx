import styles from './styles/BuildSpacecraftForm.module.css'

import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Loading from '../components/Loading';
import GoBackToSpacecrafts from '../components/GoBackToSpacecrafts';
import ErrorRedirect from '../components/ErrorRedirect';

import { useSpaceDataContext } from '../context/SpaceDataContext';
import { useState } from 'react';


function BuildSpacecraftForm () {

    const [ hasError, setHasError ] = useState(false);
    
    const { buildNewSpacecraft, isLoading } = useSpaceDataContext();
    
    async function createSpacecraft(values) {
        let response = await buildNewSpacecraft(values.name, Number(values.capacity), values.description, values.pictureUrl || undefined);
        
        return response;
    }

    const formik = useFormik({
        // The initial values for the form
        initialValues: {
            name: '',
            capacity: '',
            description: '',
            pictureUrl: ''
        },

        // Set validations for the form so the users don't submit any empty forms
        validate: (values) => {
            const errors = {};
            if (!values.name.trim()) {
                errors.name = "Name is required";
            }

            if (!values.capacity) {
                errors.capacity = "Capacity is required";
            } else if (isNaN(Number(values.capacity)) || Number(values.capacity) <= 0) {
                errors.capacity = "Capacity should be a number, and greater than 0"
            }

            if (!values.description.trim()) {
                errors.description = "The description is required";
            }

            return errors;
        },

        onSubmit: async (values, { resetForm }) => {
            // hasError is initially false, but when it's set to true 
            // it only gets reset the second time this function runs
            setHasError(false);

            let success = await createSpacecraft(values);

            if(!success) {
                setHasError(true);
                return false;
            }
            resetForm();
        }
    })

    if (isLoading) return <Loading />
    if (hasError) return <ErrorRedirect location='/spacecrafts' />

    return (
        <>
            <Box
            component="form"
            onSubmit={formik.handleSubmit}
            sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
            noValidate
            autoComplete="off"
            className={styles.form}
            >
                <div className={styles['input-container']}>
                    <label htmlFor='name'>Enter the name of the spacecraft: </label>
                    <TextField
                        id='name'
                        name="name"
                        label="Name"
                        value={formik.values.name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={Boolean(formik.touched.name && formik.errors.name)}
                        helperText={formik.touched.name && formik.errors.name}
                        />
                </div>
                <div className={styles['input-container']}>
                    <label htmlFor='capacity'>Enter the capacity: </label>
                    <TextField
                        id='capacity'
                        name="capacity"
                        label="Capacity"
                        value={formik.values.capacity}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={Boolean(formik.touched.capacity && formik.errors.capacity)}
                        helperText={formik.touched.capacity && formik.errors.capacity}
                        />
                </div>
                <div className={styles['input-container']}>
                    <label htmlFor='description'>Enter the description of the Spacecraft: </label>
                    <TextField
                        multiline
                        rows={2}
                        sx={{ '&&': {width: '500px'}}}
                        id='description'
                        name="description"
                        label="Description"
                        value={formik.values.description}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={Boolean(formik.touched.description && formik.errors.description)}
                        helperText={formik.touched.description && formik.errors.description}
                        />
                </div>
                <div className={styles['input-container']}>
                    <label htmlFor='pictureUrl'>Enter a picture link of the spacecraft: </label>
                    <TextField
                        id='pictureUrl'
                        name="pictureUrl"
                        label="Picture URL"
                        value={formik.values.pictureUrl}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        />
                </div>
                <div className={styles.buttons}>
                    <GoBackToSpacecrafts />
                    <Button 
                    type='submit' 
                    variant="contained"
                    sx={{
                        border: '1px solid #bc4123',
                        backgroundColor: '#bc4123',
                        color: 'aliceblue',
                        '&:hover': {
                        backgroundColor: '#9e351c',
                        borderColor: '#9e351c',
                    },
                    }}
                    >BUILD</Button>
                    <Button
                    type='button'
                    onClick={() => formik.resetForm()} 
                    variant="contained"
                    sx={{
                        border: '1px solid #bc4123',
                        backgroundColor: '#bc4123',
                        color: 'aliceblue',
                        '&:hover': {
                        backgroundColor: '#9e351c',
                        borderColor: '#9e351c',
                    },
                    }}
                    >ClEAR</Button>
                </div>
            </Box>
        </>
    )
}

export default BuildSpacecraftForm;