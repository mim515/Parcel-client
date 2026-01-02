import React from 'react'
import useUserRole from '../../../hooks/useUserRole'
import Loading from '../../../Components/Loading';
import UserDashboard from './UserDashboard';
import RiderDashboard from './RiderDashboard';
import AdminDashboard from './AdminDashboard';

export default function DashboardHome() {
   const {role, roleLoading} = useUserRole();

   if(roleLoading) {
    return <Loading></Loading>
   }
   if(role === 'user') {
    return <UserDashboard></UserDashboard>
   }
   if(role === 'rider') {
    return <RiderDashboard></RiderDashboard>
   }
   if(role === 'admin') {
    return <AdminDashboard></AdminDashboard>
   }
  return (
    <div>
     
    </div>
  )
}
