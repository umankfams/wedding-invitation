
import { redirect } from 'next/navigation';

export default function HomeLayout() {
    redirect('/home/dashboard');
    return null;
}
