// Routing methods
import { 
    createBrowserRouter,
    createRoutesFromElements,
    Route
} from "react-router-dom";

// Components
import RootLayout from "../components/RootLayout";

// Pages
import HomePage from "../pages/HomePage";
import Spacecrafts from "../pages/Spacecrafts";
import Planets from "../pages/Planets";
import ErrorRedirect from "../components/ErrorRedirect";
import Spacecraft from "../pages/Spacecraft";
import BuildSpacecraftForm from "../pages/BuildSpacecraftForm";

// This will be the router of the application so users could navigate throught 
// the different pages without needing to send requests to the server

// Create a router
const router = createBrowserRouter(
    createRoutesFromElements(
        // This is the parent route and it renders the layout of the page
        <Route path="/" element={<RootLayout />}>
            {/* The index page that shows once the user opens the application and it renders the HomePage element*/}
            <Route index element={<HomePage />} />

            {/* When the user navigates to this page which would be shown in the navbar, render the Spacecrafts element */}
            <Route path="spacecrafts">
                <Route index element={<Spacecrafts />} />
                <Route path="buildSpacecraft" element={<BuildSpacecraftForm />} />
                <Route path=":id" element={<Spacecraft />} />
            </Route>

            <Route path="planets" element={<Planets />} />
            <Route path="*" element={<ErrorRedirect location="/"/>} />
        </Route>
    )
)

export default router;