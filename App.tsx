import React from 'react';
import { AppProviders } from './src/app/Providers';
import { ThemeProvider } from './src/app/ThemeContext';
import RootNavigator from './src/navigation/RootNavigator';
import ErrorBoundary from './src/components/ErrorBoundary';
import LoaderOverlay from './src/components/LoaderOverlay';
import AppSnackbar from './src/components/AppSnackbar';
import NetInfo from '@react-native-community/netinfo';
import { useDispatch, useSelector } from 'react-redux';
import { processSyncQueue } from './src/utils/offlineSync';
import { setLoading, hideSnackbar } from './src/store/uiSlice';
import SyncStatusBar from './src/components/SyncStatusBar';
import { View } from 'react-native';
import { setSyncStatus } from './src/store/uiSlice';
import RestoreDraftModal from './src/components/RestoreDraftModal';
import { loadDraftLocally, clearDraft } from './src/utils/offlineSync';
import { hydrateTest, startTest } from './src/store/testFlowSlice';
import { logSync, logOffline } from './src/utils/analytics';
import './src/app/i18n';

function AppShell() {
  const dispatch = useDispatch();
  const loading = useSelector((state: any) => state.ui.loading);
  const snackbar = useSelector((state: any) => state.ui.snackbar);
  const syncStatus = useSelector((state: any) => state.ui.syncStatus);
  const lastSync = useSelector((state: any) => state.ui.lastSync);
  const [showRestoreModal, setShowRestoreModal] = React.useState(false);
  const [draftSummary, setDraftSummary] = React.useState('');

  React.useEffect(() => {
    // On mount, check for unfinished draft
    loadDraftLocally().then(draft => {
      if (draft && draft.inProgress) {
        setShowRestoreModal(true);
        setDraftSummary(`Step ${draft.step} in progress. Emotions: ${draft.emotions?.join(', ') || '-'}${draft.notes ? ', Notes: ' + draft.notes : ''}`);
      }
    });

    // Register for push notifications and set up listeners
    import('./src/app/notifications').then(({ registerForPushNotificationsAsync, setupNotificationListeners }) => {
      registerForPushNotificationsAsync().then(token => {
        // You can send token to backend here if needed
        // console.log('Expo Push Token:', token);
      });
      setupNotificationListeners(notification => {
        // Handle notification (show snackbar, navigate, etc.)
        dispatch({ type: 'ui/showSnackbar', payload: { message: notification.request.content.body, type: 'info' } });
      });
    });

    // Process sync queue on mount and when online
    const sync = async () => {
      dispatch(setSyncStatus({ status: 'syncing' }));
      dispatch(setLoading(true));
      try {
        await processSyncQueue(async (action) => {
          // TODO: implement backend sync logic here
        });
        dispatch(setSyncStatus({ status: 'idle', lastSync: new Date().toLocaleTimeString() }));
        logSync('idle');
      } catch (e) {
        dispatch(setSyncStatus({ status: 'failed' }));
        logSync('failed', e);
      }
      dispatch(setLoading(false));
    };
    NetInfo.fetch().then(state => {
      if (!state.isConnected) {
        dispatch(setSyncStatus({ status: 'offline' }));
        logOffline();
      } else {
        sync();
      }
    });
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected) {
        sync();
      } else {
        dispatch(setSyncStatus({ status: 'offline' }));
        logOffline();
      }
    });
    return () => unsubscribe();
  }, [dispatch]);

  const handleContinueDraft = async () => {
    const draft = await loadDraftLocally();
    if (draft) {
      dispatch(hydrateTest(draft));
      dispatch(startTest());
    }
    setShowRestoreModal(false);
  };

  const handleDiscardDraft = async () => {
    await clearDraft();
    setShowRestoreModal(false);
  };

  return (
    <>
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 1000 }}>
        <SyncStatusBar status={syncStatus} lastSync={lastSync} />
      </View>
      <RootNavigator />
      <LoaderOverlay visible={loading} />
      <RestoreDraftModal
        visible={showRestoreModal}
        draftSummary={draftSummary}
        onContinue={handleContinueDraft}
        onDiscard={handleDiscardDraft}
      />
      <AppSnackbar
        visible={snackbar.visible}
        message={snackbar.message}
        type={snackbar.type}
        onDismiss={() => dispatch(hideSnackbar())}
      />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AppProviders>
          <AppShell />
        </AppProviders>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
