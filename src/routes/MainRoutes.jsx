/* eslint-disable prettier/prettier */
import { lazy } from 'react';
import Loadable from 'components/Loadable';
import DashboardLayout from 'layout/Dashboard';
// import Privateroute from '../layout/Auth/Privateroute';
import Books from '../pages/Books';
import Alumni from '../pages/Alumni';
import AlumniDetails from '../pages/AlumniDetails';
import AdminChat from '../pages/AdminChat';
import Category from '../pages/Category';
import ChatBox from '../pages/ChatBox';
import Post from '../pages/Post';
import SubCategory from '../pages/SubCategory';
import UserChat from '../pages/UserChat';
import UserPanel from '../pages/UserPanel';

// Pages
const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/default')));
const Admission = Loadable(lazy(() => import('pages/Admission')));
const Visitor = Loadable(lazy(() => import('pages/Visitor')));
const StudentDetails = Loadable(lazy(() => import('pages/StudentDetails')));
const StudentProfile = Loadable(lazy(() => import('pages/StudentProfile')));
const Fees = Loadable(lazy(() => import('pages/Fees')));
const CourseName = Loadable(lazy(() => import('pages/CourseName')));
const UserDetails = Loadable(lazy(() => import('pages/UserDetails')));
const Support = Loadable(lazy(() => import('pages/Support')));

// Get current user from localStorage
const user = JSON.parse(localStorage.getItem('user'));

let dashboardChildren = [];

// Staff → only Visitor
if (user?.role === 'Staff') {
  dashboardChildren = [
    { path: 'visitor', element: <Visitor /> },
    { path: 'admission', element: <Admission /> },
    { path: 'sdetails', element: <StudentDetails /> },
    { path: 'sprofile/:id', element: <StudentProfile /> },
    { path: 'fees', element: <Fees /> },
    { path: 'alumni', element: <Alumni /> },
    { path: 'alumniDetails', element: <AlumniDetails /> },
  ];
} else {
  // Admin → all pages
  dashboardChildren = [
    { path: 'default', element: <DashboardDefault /> },
    { path: 'admission', element: <Admission /> },
    { path: 'visitor', element: <Visitor /> },
    { path: 'sdetails', element: <StudentDetails /> },
    { path: 'sprofile/:id', element: <StudentProfile /> },
    { path: 'fees', element: <Fees /> },
    { path: 'courseName', element: <CourseName /> },
    { path: 'userDetails', element: <UserDetails /> },
    { path: 'support', element: <Support /> },
    { path: 'books', element: <Books /> },
    { path: 'category', element: <Category /> },
    { path: 'chatbox', element: <ChatBox /> },
    { path: 'post', element: <Post /> },
    { path: 'subcategory', element: <SubCategory /> },
    { path: 'adminchat', element: <AdminChat /> },
    { path: 'userchat', element: <UserChat /> },
    { path: 'userpanel', element: <UserPanel /> },
    { path: 'alumni', element: <Alumni /> },
    { path: 'alumniDetails', element: <AlumniDetails /> },
  ];
}

const MainRoutes = {
  path: '/',
  element: (
    // <Privateroute>
      <DashboardLayout />
    // </Privateroute>
  ),
  children: [
    { path: '/', element: <DashboardDefault /> },
    { path: 'dashboard', children: dashboardChildren },
  ],
};

export default MainRoutes;
