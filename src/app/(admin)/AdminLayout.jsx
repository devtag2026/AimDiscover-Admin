import React from 'react'
import { AdminGuard } from '@/components/Admin/AdminGuard';
const AdminLayout = ({children}) => {
  return (
    <AdminGuard>{children}</AdminGuard>
  )
}
export default AdminLayout;