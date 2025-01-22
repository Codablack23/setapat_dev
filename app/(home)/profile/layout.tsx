import BottomBar from '../BottomBar';

export const metadata = {
    title: 'Setapat | Profile',
    description: 'Setapat systems',
}

interface LayoutProps{
    children: React.ReactNode
}

export default function Layout({children}:LayoutProps ) {
    return (
        <main>
            {children}
            <BottomBar currentTab="profile"/>
        </main>
        )
}