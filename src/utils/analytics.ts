// Simple analytics utility for logging app events
// Replace with real analytics SDK integration as needed

export type AnalyticsEvent = {
  type: string;
  payload?: any;
};

const logEvent = (event: AnalyticsEvent) => {
  // For now, just log to console. Replace with analytics SDK call.
  console.log('[Analytics]', event.type, event.payload || '');
};

export const logError = (error: Error, info?: any) => {
  logEvent({ type: 'error', payload: { error: error.message, info } });
};

export const logSync = (status: string, details?: any) => {
  logEvent({ type: 'sync', payload: { status, details } });
};

export const logOffline = (details?: any) => {
  logEvent({ type: 'offline', payload: details });
};

export default logEvent;
