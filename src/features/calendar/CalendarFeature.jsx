import React from 'react';

import CalendarPage from '../../components/Calander/CalendarPage';
import { useAppState } from '../app/AppStateProvider';

export function CalendarFeature() {
  const { events, eventsLoading, loadEvents } = useAppState();

  React.useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  return (
    <>
      {eventsLoading && <p>Loading events...</p>}
      <CalendarPage events={events} />
    </>
  );
}
