import { MockNotificationProvider } from '~/components/notification/MockNotificationContext'
import { NotificationsPage } from '~/components/notification/NotificationsPage'

export default function NotificationsRoute() {
  return (
    <MockNotificationProvider>
      <NotificationsPage />
    </MockNotificationProvider>
  )
} 