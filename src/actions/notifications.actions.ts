"use server";

import { prisma } from "@/lib/prisma";

export async function getNotifications() {
  return await prisma.notification.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: 10,
  });
}

export async function markAllAsRead() {
  await prisma.notification.updateMany({
    where: {
      isRead: false,
    },
    data: {
      isRead: true,
    },
  });

  return {
    success: true,
  };
}

export async function createNotification(title: string, message: string) {
  return await prisma.notification.create({
    data: {
      title,
      message,
    },
  });
}

export async function getUnreadNotificationCount(){
    return await prisma.notification.count({
        where:{
            isRead:false,
        }
    })
}