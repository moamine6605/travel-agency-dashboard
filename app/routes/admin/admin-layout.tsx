import React from 'react'
import { Outlet } from 'react-router'

function AdminLayout() {
    return (
        <div className='admin-layout'>
            MobileSidebar
            <aside className='w-ful max-w-[270px]'>
                Sidebar
            </aside>
            <aside className='children'>
                <Outlet/>

            </aside>
        </div>
    )
}

export default AdminLayout
