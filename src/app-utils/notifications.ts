import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Request permissions and get Expo push token
export async function registerForPushNotificationsAsync(): Promise<string | undefined> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== 'granted') {
    return undefined;
  }
  const token = (await Notifications.getExpoPushTokenAsync()).data;
  return token;
}

// Listen for notifications (foreground/background)
export function setupNotificationListeners(onNotification: (data: Notifications.Notification) => void) {
  Notifications.addNotificationReceivedListener(onNotification);
  Notifications.addNotificationResponseReceivedListener(response => {
    if (response.notification) onNotification(response.notification);
  });
}

// Schedule a local notification (reminder)
export async function scheduleLocalReminder(title: string, body: string, seconds: number) {
  await Notifications.scheduleNotificationAsync({
    content: { title, body },
    // @ts-expect-error
    trigger: { type: 'timeInterval', seconds, repeats: false }
  });
  await Notifications.scheduleNotificationAsync({
    content: { title, body },
    // @ts-expect-error
    trigger: { type: 'timeInterval', seconds, repeats: false }
  });
// ...existing code...
}

// Cancel all scheduled local notifications
export async function cancelAllLocalReminders() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
