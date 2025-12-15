import React, { useState } from 'react';
import styles from './StudentLayout.module.css';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, ClipboardList, Box, User, LogOut, Menu, BookOpen, Bell, HelpCircle } from 'lucide-react';

const StudentSidebarItem = ({ to, icon: Icon, label }) => (
    <NavLink to={to} className={({ isActive }) => (isActive ? styles.navItemActive : styles.navItem)}>
        <Icon size={20} className={styles.icon} />
        <span className={styles.navLabel}>{label}</span>
    </NavLink>
);

const StudentLayout = () => {
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const handleLogout = () => {
        navigate('/login');
    };

    return (
        <div className={styles.root}>
            {/* Sidebar */}
            <aside className={`${styles.sidebar} ${isSidebarOpen ? styles.sidebarExpanded : styles.sidebarCollapsed}`}>
                <div className={styles.sidebarHeader}>
                    {isSidebarOpen ? (
                        <div>
                            <h1 className={styles.title}>Student</h1>
                        </div>
                    ) : (
                        <div className={styles.monoInitial}>S</div>
                    )}
                </div>

                <nav className={styles.nav}>
                    <StudentSidebarItem to="/student" icon={LayoutDashboard} label={isSidebarOpen ? 'Dashboard' : ''} />
                    <StudentSidebarItem to="/student/request" icon={PlusCircle} label={isSidebarOpen ? 'Make Request' : ''} />
                    <StudentSidebarItem to="/student/logs" icon={ClipboardList} label={isSidebarOpen ? 'My Logs' : ''} />
                    <StudentSidebarItem to="/student/assets" icon={Box} label={isSidebarOpen ? 'My Assets' : ''} />
                    <StudentSidebarItem to="/student/courses" icon={BookOpen} label={isSidebarOpen ? 'Course Materials' : ''} />
                    <StudentSidebarItem to="/student/announcements" icon={Bell} label={isSidebarOpen ? 'Announcements' : ''} />

                </nav>

                <div className={styles.signout}>
                    <button onClick={handleLogout} className={`${styles.signoutBtn} ${!isSidebarOpen ? styles.centered : ''}`}>
                        <LogOut size={20} className={styles.icon} />
                        {isSidebarOpen && <span className={styles.navLabel}>Sign Out</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
                <header className={styles.header}>
                    <div className={styles.headerLeft}>
                        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className={styles.menuBtn}>
                            <Menu size={24} />
                        </button>
                        <h2 className={styles.pageTitle}>Student Dashboard</h2>
                    </div>

                    <div className={styles.userArea}>
                        <div className={styles.userText}>
                            <p className={styles.userName}>Student User</p>
                            <p className={styles.userDept}>Computer Eng.</p>
                        </div>
                        <div className={styles.avatar}>SU</div>
                    </div>
                </header>

                <div className={styles.content}>
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default StudentLayout;
