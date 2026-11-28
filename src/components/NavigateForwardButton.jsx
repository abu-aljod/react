import Button from '@mui/material/Button';

import { usePagesHistoryContext } from '../context/HistoryContext';

function NavigateForwardButton() {

    const { handleForwardClick, canGoForward } = usePagesHistoryContext();

  return (
     <Button variant="contained" onClick={handleForwardClick} disabled={!canGoForward}>
      {`Forward >`}
    </Button>
  )
}

export default NavigateForwardButton;