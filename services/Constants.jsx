
import { LayoutDashboard, Calendar } from 'lucide-react'
// which is list of sidebar items
export const SideBarOptions = [
    {
        name:'Dashboard',
        icon: LayoutDashboard,
        path: '/dashboard'
    },
    {
        name:'Scheduled Interview',
        icon: Calendar,
        path: '/scheduled-interview'
    },
    {
        name:'All Interview',
        icon: LayoutDashboard,
        path: '/all-interview'
    },
    {
        name:'Billing',
        icon: LayoutDashboard,
        path: '/billing'
    },
    {
        name:'Settings',
        icon: LayoutDashboard,
        path: '/settings'
    }
]
