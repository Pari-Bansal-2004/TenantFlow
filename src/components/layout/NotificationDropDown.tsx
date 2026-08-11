"use client";

import { Bell } from "lucide-react";
import { useEffect, useState } from "react";
import { getNotifications, getUnreadNotificationCount, markAllAsRead } from "@/actions/notifications.actions";

export default function NotificationDropdown() {
    const [unreadCount, setUnreadCount] = useState(0);
    const [notifications, setNotifications] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
useEffect(() => {
  async function loadNotifications() {
    const data = await getNotifications();
    const count = await getUnreadNotificationCount();
    setUnreadCount(count);
    setNotifications(data);
  }

  if (open) {
    loadNotifications();
  }
}, [open]);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative rounded-full p-2 hover:bg-slate-100"
      >
        <Bell size={22} />

        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs font-semibold">
            {unreadCount>9?"9+":unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-[calc(100vw-2rem)] sm:w-80 max-w-[20rem] rounded-xl border bg-white shadow-lg z-50">
          <div className="border-b p-4">
            <h3 className="font-semibold">
              Notifications
            </h3>
          </div>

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
        <p className="font-medium">{notification.title}</p>

        <p className="text-sm text-slate-500">
          {notification.message}
        </p>

        <p className="mt-1 text-xs text-slate-400">
          {new Date(notification.createdAt).toLocaleString()}
        </p>
      </div>
    ))
  )}
</div>

          <div className="border-t p-3 text-center">
            <button 
            onClick={async () => {
                await markAllAsRead();
                const data = await getNotifications();
                const count = await getUnreadNotificationCount();
                setNotifications(data);
                setUnreadCount(count);
            }}
            className="text-sm font-medium text-blue-600 hover:underline">
              Mark all as read
            </button>
          </div>
        </div>
      )}
    </div>
  );
}