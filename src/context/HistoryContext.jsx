import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

// Create a new context
const visitedPagesHistory = createContext();

// We are getting the children of this function as props to use them
export function PagesHistoryProvider ({ children }) {

    // Create a state to store the pages the user visits, 
    // the initial value is '/' because the first page the user visits by default is home
    const [ history, setHistory ] = useState(['/']);

    // Creating index state so we track the page the user currently in
    // Since the first page visited is the first one in the array, the current index when the user first opens the application is 0 
    const [ currentIndex, setCurrentIndex ] = useState(0);

    // This method will be used to navigate user to different pages based on the index
    const navigate = useNavigate()

    // Those are boolean to change the 'back' and 'forward' buttons between clickable and disabled
    const canGoBack= currentIndex > 0;
    const canGoForward = currentIndex < history.length - 1;

    // This function will allow us to track the pages the user visits
    const handleLinkClick = (page) => {
        // If the user navigates to the same page they are currently in, don't do anything
        if (page === history[currentIndex]) return;

        // Each time the user navigates to a new page, meaning they click on of the NavLinks:
        // Get the history from the prevoius ones, add the new page visited, and assign it to the variable
        const updatedHistory = [...history.slice(0, currentIndex + 1), page];
        // Reset the history to the new updated version
        setHistory(updatedHistory);
        
        // The new page visited is the last one in the history array since it's the last one was added
        // so its index is the last index in the array which is the length - 1
        setCurrentIndex(updatedHistory.length - 1);
    }


    // The function when the user clicks to go back
    const handleBackClick = () => {
        // If there is nothing to go back to, don't do anything
        if (!canGoBack) return;

        // when the user goes back, the new index is the current one - 1
        let prevIndex = currentIndex - 1;
        // set the currenct index to the new one we are navigating to
        setCurrentIndex(prevIndex);
        // navigate to the page with this index, it will be the one before the page we are in now
        navigate(history[prevIndex]);
    }

    // The function when the ueser clicks to go froward
    const handleForwardClick = () => {
        // if there are no pages forward don't do anything
        if (!canGoForward) return;

        // The index of forward page is right above the current one by 1 index so current + 1
        let nextIndex = currentIndex + 1;
        // Set the new index to the new one
        setCurrentIndex(nextIndex);
        // Navigate to that page
        navigate(history[nextIndex]);
    }

    return (
        // Provide the functions and boolean varibales I created to all the children
        <visitedPagesHistory.Provider value=
        {{ canGoBack, 
            canGoForward, 
            handleBackClick, 
            handleForwardClick, 
            handleLinkClick}}
        >
            {children}
        </visitedPagesHistory.Provider>
    )
}

export function usePagesHistoryContext () {
    return useContext(visitedPagesHistory);
}