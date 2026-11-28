import Button from '@mui/material/Button';

import { usePagesHistoryContext } from '../context/HistoryContext';

function NavigateBackButton() {

    const { handleBackClick, canGoBack } = usePagesHistoryContext();

  return (
    <Button variant="contained" onClick={handleBackClick} disabled={!canGoBack}>
      {`< Back`}
    </Button>
  );
}

export default NavigateBackButton;
