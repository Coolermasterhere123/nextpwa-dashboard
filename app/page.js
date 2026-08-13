'use client';

import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  BarChart3,
  Bell,
  Search,
  Menu,
  ArrowUpRight,
  TrendingUp,
  Clock,
  Calendar
} from 'lucide-react';
import { useState } from 'react';

const styles = {
  sidebar: {
    position: 'fixed',
    left: 0,
    top: 0,
    bottom: 0,
    width: '240px',
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    backdropFilter: 'blur(12px)',
    borderRight: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  sidebarTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '10px',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 14px',
    borderRadius: '10px',
    color: '#94a3b8',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  navItemActive: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    color: '#3b82f6',
  },
  mainContent: {
    marginLeft: '240px',
    padding: '24px 32px',
    minHeight: '100vh',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 0',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    marginBottom: '24px',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '12px',
    padding: '8px 16px',
    width: '300px',
  },
  searchInput: {
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: 'white',
    width: '100%',
    fontSize: '14px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '20px',
    marginBottom: '32px',
  },
  statCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '16px',
    padding: '20px',
    transition: 'all 0.3s',
  },
  statLabel: {
    color: '#94a3b8',
    fontSize: '14px',
    fontWeight: '500',
    marginBottom: '8px',
  },
  statValue: {
    fontSize: '28px',
    fontWeight: 'bold',
    marginBottom: '4px',
  },
  statChange: {
    fontSize: '13px',
    color: '#34d399',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  activityList: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '16px',
    padding: '20px',
  },
  activityItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
  },
  activityLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  activityIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityContent: {
    display: 'flex',
    flexDirection: 'column',
  },
  activityTitle: {
    fontSize: '14px',
    fontWeight: '500',
  },
  activityTime: {
    fontSize: '12px',
    color: '#64748b',
  },
};

export default function Home() {
  const [activeNav, setActiveNav] = useState('Dashboard');

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: BarChart3, label: 'Analytics' },
    { icon: Users, label: 'Team' },
    { icon: Calendar, label: 'Calendar' },
    { icon: Settings, label: 'Settings' },
  ];

  const stats = [
    { label: 'Total Revenue', value: '$54,239', change: '+12.5%' },
    { label: 'Active Users', value: '8,423', change: '+8.2%' },
    { label: 'Conversion Rate', value: '3.6%', change: '+2.1%' },
    { label: 'Avg. Session', value: '4m 32s', change: '+5.8%' },
  ];

  const activities = [
    { icon: TrendingUp, title: 'New user registration', time: '2 minutes ago' },
    { icon: Clock, title: 'System maintenance scheduled', time: '1 hour ago' },
    { icon: ArrowUpRight, title: 'Revenue milestone reached', time: '3 hours ago' },
    { icon: Users, title: 'Team meeting completed', time: '5 hours ago' },
  ];

  return (
    <div>
      {/* Sidebar */}
      <motion.div 
        style={styles.sidebar}
        initial={{ x: -240 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div>
          <h2 style={styles.sidebarTitle}>Dashboard</h2>
          <div style={{ fontSize: '12px', color: '#64748b' }}>v2.0.0</div>
        </div>
        
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.label;
            return (
              <div
                key={item.label}
                style={{
                  ...styles.navItem,
                  ...(isActive ? styles.navItemActive : {}),
                }}
                onClick={() => setActiveNav(item.label)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </nav>
      </motion.div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <Menu size={24} style={{ color: '#94a3b8', cursor: 'pointer' }} />
            <div style={styles.searchBox}>
              <Search size={18} style={{ color: '#64748b' }} />
              <input 
                style={styles.searchInput}
                placeholder="Search..."
                type="text"
              />
            </div>
          </div>
          <div style={styles.headerRight}>
            <Bell size={20} style={{ color: '#94a3b8', cursor: 'pointer' }} />
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '14px',
              cursor: 'pointer',
            }}>
              JD
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              style={styles.statCard}
              className="card-hover"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div style={styles.statLabel}>{stat.label}</div>
              <div style={styles.statValue}>{stat.value}</div>
              <div style={styles.statChange}>
                <ArrowUpRight size={16} />
                {stat.change}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Activity Feed */}
        <motion.div
          style={styles.activityList}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 style={{ marginBottom: '16px', fontSize: '18px', fontWeight: '600' }}>
            Recent Activity
          </h3>
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <div key={index} style={styles.activityItem}>
                <div style={styles.activityLeft}>
                  <div style={styles.activityIcon}>
                    <Icon size={18} style={{ color: '#3b82f6' }} />
                  </div>
                  <div style={styles.activityContent}>
                    <div style={styles.activityTitle}>{activity.title}</div>
                    <div style={styles.activityTime}>{activity.time}</div>
                  </div>
                </div>
                <ArrowUpRight size={18} style={{ color: '#64748b', cursor: 'pointer' }} />
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}