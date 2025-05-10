
import { LayoutDashboard, Calendar } from 'lucide-react'
import {
  Code2Icon,
  User2Icon,
  BriefcaseBusinessIcon,
  Puzzle,
  LandmarkIcon
} from 'lucide-react'; 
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

export const InterviewType = [
  { title: 'Technical', icon: Code2Icon },
  { title: 'Behavioral', icon: User2Icon },
  { title: 'Experience', icon: BriefcaseBusinessIcon },
  { title: 'Problem Solving', icon: Puzzle },
  { title: 'Leadership', icon: LandmarkIcon }, // Or any icon you prefer
];