import { Outlet } from 'react-router-dom';
import Header from './Header';

// context
import { PagesHistoryProvider } from "../context/HistoryContext";
import { SpaceDataProvider } from '../context/SpaceDataContext';

function RootLayout() {
  return (
    <SpaceDataProvider>   
      <PagesHistoryProvider>
      {/* The layout of each page */}

      {/* Render the header */}
        <Header />
        <main>
          {/* Then the outlet of the page depending on what page is it */}
          <Outlet />
        </main>
      </PagesHistoryProvider>
    </SpaceDataProvider>
  );
}

export default RootLayout;