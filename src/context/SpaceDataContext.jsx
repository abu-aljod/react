import 
{ createContext, 
    useContext, 
    useState,
    useEffect
} from "react";

import SpaceTravelApi from '../services/SpaceTravelApi'

// Create a new context
const SpaceDataContext = createContext();

export function SpaceDataProvider ({ children }) {

    const [ spacecrafts, setSpacecrafts ] = useState([]);
    const [ planets, setPlanets ] = useState([]);
    const [error, setError] = useState(null);
    const [ isLoading, setIsLoading ] = useState(false);

    // This function is to load all saved data
    async function fetchAllData() {
        try {
            setIsLoading(true);

            // get the data for planets and spacecrafts
            const planetsResponse = await SpaceTravelApi.getPlanets();
            const spacecraftsResponse = await SpaceTravelApi.getSpacecrafts();
    
            // If we don't get data back alert the user (redirecting to homepage will be handled we the funciton is called)
             if (planetsResponse.isError) {
                setError("Failed to load data");
                alert("Something went wrong, planets were not found");
                return false;
            }
            if (spacecraftsResponse.isError) {
                setError("Failed to load data");
                alert("Something went wrong, spacecrafts were not found");
                return false;
            }
    
            setPlanets(planetsResponse.data);
            setSpacecrafts(spacecraftsResponse.data);
        }catch(error){
            console.error(error);
        }finally{
            setIsLoading(false);
        }
    }
    // When the page loads fetch all data
    useEffect(() => {
        fetchAllData();
    }, [])

    async function getSpacecraft(id) {
        setIsLoading(true);

        try {
            const response = await SpaceTravelApi.getSpacecraftById({ id });
            
            if(response.isError) {
                alert ("Something went wrong");
                return false;
            } 
    
            return response.data;
        } catch(error) {
            alert("Someting went wrong");
            console.error(error);
            return false;
        } finally {
            setIsLoading(false);
        } 
    }

    async function buildNewSpacecraft(name, capacity, description, pictureUrl) {
        setIsLoading(true);

        try {
            const response = await SpaceTravelApi.buildSpacecraft({name, capacity, description, pictureUrl});
            
            if(response.isError) {
                alert ("Something went wrong");
                return false;
            }

            // refresh the info after building the spacecraft
            await fetchAllData();
            
            alert("Successfully Built!")
            return true;
        } catch(error) {
            alert("Someting went wrong");
            console.error(error);
            return false;
        }  finally {
            setIsLoading(false);
        } 
    }

    async function destroySpacecraft(id) {
        setIsLoading(true);

        try {
            const response = await SpaceTravelApi.destroySpacecraftById({id});
            
            if(response.isError) {
                alert ("Something went wrong");
                return false;
            }

            // refresh the info after building the spacecraft
            await fetchAllData();
            
            return true;
        } catch(error) {
            alert("Someting went wrong");
            console.error(error);
            return false;
        }  finally {
            setIsLoading(false);
        } 
    }

    async function sendSpacecraftToOtherPlanet(spacecraftId, targetPlanetId) {
        setIsLoading(true);

        try {
            const response = await SpaceTravelApi.sendSpacecraftToPlanet({spacecraftId, targetPlanetId})
            
            if(response.isError) {
                alert ("Something went wrong");
                return false;
            }

            // refresh the info after building the spacecraft
            await fetchAllData();
            
            alert("Successfully Sent!")
            return true;
        } catch(error) {
            alert("Someting went wrong");
            console.error(error);
            return false;
        }  finally {
            setIsLoading(false);
        } 
    }

    return (
        <SpaceDataContext.Provider
            value={{
            spacecrafts,
            planets,
            error,
            isLoading,
            getSpacecraft,
            buildNewSpacecraft,
            destroySpacecraft,
            sendSpacecraftToOtherPlanet,
            }}
        >
            {children}
        </SpaceDataContext.Provider>
    )
}

export function useSpaceDataContext () {
    return useContext(SpaceDataContext); 
}