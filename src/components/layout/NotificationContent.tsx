import { getNotifications } from "@/actions/notifications.actions";

export default async function NotificationContent() {
  const notifications = await getNotifications();

  return (
    <div className="max-h-80 overflow-y-auto">
      {notifications.length === 0 ? (
        <div className="p-4 text-center text-sm text-slate-500">
          No notifications found.
        </div>
      ) : (
        notifications.map((notification) => (
          <div
            key={notification.id}
            className={`border-b p-4 hover:bg-slate-50 ${
              !notification.isRead ? "bg-blue-50" : ""
            }`}
          >
            <p className="font-medium">
              {notification.title}
            </p>

            <p className="text-sm text-slate-500">
              {notification.message}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              {notification.createdAt.toLocaleString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
}