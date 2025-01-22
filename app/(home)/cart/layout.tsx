import AuthCheck from '../components/AuthCheck';
import BottomBar from '../BottomBar';

interface Props {
    children: React.ReactNode
}

export const metadata = {
    title: 'Setapat | Orders',
    description: 'Setapat systems',
}

export default function Layout({children}:Props) {

    return (
        <main>
        <AuthCheck>
            {children}
        </AuthCheck>
        <BottomBar currentTab="orders"/>
        </main>
    )
}