import React from 'react';
import { useTrackingStore } from '../../features/tracking/store/trackingStore';
import { useTabStore } from '../../features/tabs/store/tabStore';

export const StatsPage: React.FC = () => {
  const { sessions, getDailyDuration } = useTrackingStore();
  const { blockedDomains } = useTabStore();

  const focusTime = getDailyDuration('focus');
  const breakTime = getDailyDuration('break');

  return (
    <div style={{ padding: '1rem', background: 'white', borderRadius: '8px' }}>
      <h2>Statistics</h2>
      
      <div style={{ marginBottom: '2rem' }}>
        <h3>Today's Activity</h3>
        <p><strong>Focus Time:</strong> {Math.round(focusTime)} minutes</p>
        <p><strong>Break Time:</strong> {Math.round(breakTime)} minutes</p>
        <p><strong>Total Sessions:</strong> {sessions.length}</p>
      </div>

      <div>
        <h3>Productivity Rules</h3>
        <p><strong>Blocked Sites:</strong> {blockedDomains.length}</p>
        <ul>
          {blockedDomains.map(d => <li key={d}>{d}</li>)}
        </ul>
      </div>
    </div>
  );
};
