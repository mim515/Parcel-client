import React from 'react'
import UseAuth from '../hooks/UseAuth';
import useUserRole from '../hooks/useUserRole';
import { Navigate } from 'react-router';

export default function AdminRoute({children}) {

  const {user, loading} = UseAuth();
  const {role, roleLoading} = useUserRole();
  
  if (loading || roleLoading) {
    return <span className="loading loading-spinner loading-xl"></span>;
  }

  if(!user || role !== 'admin') {
    return <Navigate to="/forbidden" state={{ from: location.pathname }} replace />;
  }
  return children;
}
