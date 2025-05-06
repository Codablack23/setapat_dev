"use client"
import { ReactNode } from 'react';
import NotificationContext from './NotificationContext';
import useUserNotifications from '@/hooks/useUserNotifications';

interface NotificationProviderProps{
    children:ReactNode
}

export default function NotificationProvider(props: NotificationProviderProps) {

    const data = useUserNotifications()
    return (
        <NotificationContext.Provider value={data}>
            {props.children}
        </NotificationContext.Provider>
    )
}