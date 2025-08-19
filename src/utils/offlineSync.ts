import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TestFlowState } from '../store/testFlowSlice';

const TEST_DRAFT_KEY = 'testFlowDraft';
const SYNC_QUEUE_KEY = 'syncQueue';

export async function saveDraftLocally(draft: TestFlowState) {
  await AsyncStorage.setItem(TEST_DRAFT_KEY, JSON.stringify(draft));
}

export async function loadDraftLocally(): Promise<TestFlowState | null> {
  const data = await AsyncStorage.getItem(TEST_DRAFT_KEY);
  return data ? JSON.parse(data) : null;
}

export async function queueSyncAction(action: any) {
  const queue = await AsyncStorage.getItem(SYNC_QUEUE_KEY);
  const arr = queue ? JSON.parse(queue) : [];
  arr.push(action);
  await AsyncStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(arr));
}

export async function processSyncQueue(syncFn: (action: any) => Promise<void>) {
  const state = await NetInfo.fetch();
  if (!state.isConnected) return;
  const queue = await AsyncStorage.getItem(SYNC_QUEUE_KEY);
  if (!queue) return;
  const arr = JSON.parse(queue);
  for (const action of arr) {
    try {
      await syncFn(action);
    } catch (e) {
      // If sync fails, keep in queue
      continue;
    }
  }
  await AsyncStorage.removeItem(SYNC_QUEUE_KEY);
}

export async function clearDraft() {
  await AsyncStorage.removeItem(TEST_DRAFT_KEY);
}
