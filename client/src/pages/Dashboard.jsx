import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { FiUsers, FiActivity, FiBox, FiCalendar } from 'react-icons/fi';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'];

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalMembers: 0,
    activeMembers: 0,
    equipmentCount: 0,
    todaysBookings: 0,
    planDistribution: [],
    attendanceTrends: []
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard');
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h1 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <FiActivity /> Dashboard Overview
      </h1>
      
      <div className="dashboard-cards">
        <div className="card stat-card" style={{ borderTop: '4px solid #6366f1' }}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
            <h3>Total Members</h3>
            <FiUsers size={24} color="#6366f1" opacity={0.7} />
          </div>
          <p>{stats.totalMembers}</p>
        </div>
        <div className="card stat-card" style={{ borderTop: '4px solid #10b981' }}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
            <h3>Active Memberships</h3>
            <FiActivity size={24} color="#10b981" opacity={0.7} />
          </div>
          <p>{stats.activeMembers}</p>
        </div>
        <div className="card stat-card" style={{ borderTop: '4px solid #f59e0b' }}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
            <h3>Equipment</h3>
            <FiBox size={24} color="#f59e0b" opacity={0.7} />
          </div>
          <p>{stats.equipmentCount}</p>
        </div>
        <div className="card stat-card" style={{ borderTop: '4px solid #ef4444' }}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
            <h3>Today's Bookings</h3>
            <FiCalendar size={24} color="#ef4444" opacity={0.7} />
          </div>
          <p>{stats.todaysBookings}</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '20px', color: 'var(--text-secondary)' }}>Membership Plans Distribution</h3>
          <div style={{ height: '300px' }}>
            {stats.planDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.planDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                    label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {stats.planDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [value, 'Members']} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div style={{display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)'}}>
                No membership data available
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '20px', color: 'var(--text-secondary)' }}>Recent Attendance</h3>
          <div style={{ height: '300px' }}>
            {stats.attendanceTrends.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.attendanceTrends} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                  <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} tickMargin={10} />
                  <YAxis stroke="var(--text-muted)" fontSize={12} allowDecimals={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--surface-color)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--text-primary)' }}
                  />
                  <Bar dataKey="checkins" name="Check-Ins" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div style={{display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)'}}>
                No recent attendance data
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
