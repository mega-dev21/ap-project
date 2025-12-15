import React, { useState } from 'react';
import styles from './Layout.module.css';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, Building2, Users, LogOut, User, X, ClipboardList, ChevronDown, ChevronUp } from 'lucide-react';

const SidebarItem = ({ to, icon: Icon, label }) => (
    <NavLink to={to} className={({ isActive }) => (isActive ? styles.sidebarItemActive : styles.sidebarItem)}>
        <Icon size={20} />
        <span className={styles.sidebarLabel}>{label}</span>
    </NavLink>
);

const OrganizationDropdown = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const isActive = location.pathname.includes('/admin/faculty') || location.pathname.includes('/admin/department');

    return (
        <div className={styles.dropdownContainer}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={isActive ? styles.sidebarItemActive : styles.sidebarItem}
            >
                <Building2 size={20} />
                <span className={styles.sidebarLabel}>Organization</span>
                {isOpen ? <ChevronUp size={16} className={styles.chevron} /> : <ChevronDown size={16} className={styles.chevron} />}
            </button>
            {isOpen && (
                <div className={styles.dropdownMenu}>
                    <NavLink
                        to="/admin/faculty"
                        className={({ isActive }) => isActive ? styles.subItemActive : styles.subItem}
                    >
                        Faculty
                    </NavLink>
                    <NavLink
                        to="/admin/department"
                        className={({ isActive }) => isActive ? styles.subItemActive : styles.subItem}
                    >
                        Department
                    </NavLink>
                </div>
            )}
        </div>
    );
};

const AdminProfileModal = ({ isOpen, onClose }) => {
    const [name, setName] = useState('Admin Profile');
    const [id, setId] = useState('1507160');
    const [password, setPassword] = useState('11112222');

    if (!isOpen) return null;

    return (
        <div className={styles.backdrop}>
            <div className={styles.modal}>
                <div className={styles.modalHeader}>
                    <h2 style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontWeight: 700 }}>
                        <User style={{ color: '#2563eb' }} /> Admin Profile
                    </h2>
                    <button onClick={onClose} className={styles.closeBtn} aria-label="close">
                        <X size={20} />
                    </button>
                </div>

                <div className={styles.modalBody}>
                    <div style={{ marginBottom: '1rem' }}>
                        <label className={styles.label}>Admin Name</label>
                        <input value={name} onChange={(e) => setName(e.target.value)} className={styles.input} />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label className={styles.label}>Admin ID</label>
                        <input value={id} onChange={(e) => setId(e.target.value)} className={styles.input} />
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <label className={styles.label}>Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={styles.input} />
                        <p className={styles.helperText}>You can change your password here.</p>
                    </div>
                </div>

                <div className={styles.modalFooter}>
                    <button onClick={onClose} className={`${styles.btn} ${styles.btnGhost}`}>Cancel</button>
                    <button onClick={onClose} className={`${styles.btn} ${styles.btnPrimary}`}>Confirm</button>
                </div>
            </div>
        </div>
    );
};

const Layout = () => {
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => navigate('/login');

    return (
        <div className={styles.root}>
            <aside className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <h1 className={styles.title}>AssetManager</h1>
                    <p className={styles.subtitle}>Department Edition</p>
                </div>

                <nav className={styles.nav}>
                    <SidebarItem to="/admin" icon={LayoutDashboard} label="Dashboard" />
                    <SidebarItem to="/admin/assets" icon={Package} label="Assets" />
                    <OrganizationDropdown />
                    <SidebarItem to="/admin/staff" icon={Users} label="Staff" />
                    <SidebarItem to="/admin/borrowing-logs" icon={ClipboardList} label="Borrowing Logs" />
                </nav>

                <div className={styles.signout}>
                    <button onClick={handleLogout} className={`${styles.btn} ${styles.btnGhost}`}>
                        <LogOut size={18} />
                        <span className={styles.sidebarLabel} style={{ marginLeft: '0.5rem' }}>Sign Out</span>
                    </button>
                </div>
            </aside>

            <main className={styles.main}>
                <header className={styles.header}>
                    <h2 className={styles.title}>Department Overview</h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }} onClick={() => setIsProfileOpen(true)}>
                            <div style={{ textAlign: 'right' }}>
                                <p className={styles.subtitle} style={{ fontWeight: 600, color: '#111827' }}>Admin Profile</p>
                                <p className={styles.subtitle}>Admin</p>
                            </div>
                            <div className={styles.avatar} style={{ background: '#dbeafe', color: '#1e40af', border: '2px solid #fff' }}>AB</div>
                        </div>
                        <div className={styles.divider} />
                        <button onClick={handleLogout} className={`${styles.btn} ${styles.btnGhost}`}>Log Out</button>
                    </div>
                </header>

                <div className={styles.content}>
                    <Outlet />
                </div>
            </main>

            <AdminProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
        </div>
    );
};

export default Layout;
