import React, { useEffect } from 'react';
import styles from './Dashboard.module.scss';
import { useAiStore } from '../../features/ai/store/aiStore';
import { useTaskStore } from '../../features/tasks/store/taskStore';
import { useTrackingStore } from '../../features/tracking/store/trackingStore';
import { aiAgent } from '../../features/ai/services/AiAgent';
import clsx from 'clsx';

export const Dashboard: React.FC = () => {
  const { insights } = useAiStore();
  const { tasks } = useTaskStore();
  const { currentSession, getDailyDuration } = useTrackingStore();

  useEffect(() => {
    // Trigger AI analysis on mount
    aiAgent.analyze();
  }, []);

  const pendingTasks = tasks.filter(t => !t.completed).length;
  const highPriTasks = tasks.filter(t => !t.completed && t.priority === 'high').length;

  return (
    <div className={styles.dashboard}>
      
      {/* AI Insights Section */}
      <section className={styles.section}>
        <h2>AI Insights</h2>
        {insights.length === 0 ? (
          <p style={{ color: '#999', fontSize: '0.9rem' }}>No new insights. You are doing great!</p>
        ) : (
          insights.slice(0, 3).map(insight => (
            <div key={insight.id} className={clsx(styles.insightCard, styles[insight.type])}>
              <p>{insight.message}</p>
              {insight.action && (
                <button onClick={insight.action}>{insight.actionLabel || 'Apply'}</button>
              )}
            </div>
          ))
        )}
      </section>

      {/* Current Focus Section */}
      <section className={styles.section}>
        <h2>Current Session</h2>
        {currentSession ? (
          <div className={styles.statsGrid}>
            <div className={styles.statItem}>
              <span className={styles.value}>
                {Math.floor((Date.now() - currentSession.startTime) / 60000)}m
              </span>
              <span className={styles.label}>Focusing</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.value}>{currentSession.type.toUpperCase()}</span>
              <span className={styles.label}>Mode</span>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '1rem' }}>
            <p>No active session</p>
            <button onClick={() => useTrackingStore.getState().startSession('focus')}>
              Start Focus
            </button>
          </div>
        )}
      </section>

      {/* Quick Stats */}
      <section className={styles.section}>
        <h2>Overview</h2>
        <div className={styles.statsGrid}>
          <div className={styles.statItem}>
            <span className={styles.value}>{pendingTasks}</span>
            <span className={styles.label}>Pending Tasks</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.value} style={{ color: '#dc3545' }}>{highPriTasks}</span>
            <span className={styles.label}>High Priority</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.value}>{Math.round(getDailyDuration('focus'))}m</span>
            <span className={styles.label}>Focus Today</span>
          </div>
        </div>
      </section>

    </div>
  );
};
