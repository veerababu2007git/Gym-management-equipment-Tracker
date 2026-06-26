import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { FiClock } from 'react-icons/fi';

const Attendance = () => {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const fetchAttendance = async () => {
      const res = await api.get('/attendance');
      setRecords(res.data);
    };
    fetchAttendance();
  }, []);

  return (
    <div>
      <h1 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <FiClock /> Attendance Records
      </h1>
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Member Name</th>
              <th>Check-In Date</th>
              <th>Check-In Time</th>
            </tr>
          </thead>
          <tbody>
            {records.length === 0 ? (
              <tr>
                <td colSpan="3" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  No attendance records found
                </td>
              </tr>
            ) : records.map(record => (
              <tr key={record._id}>
                <td style={{fontWeight: '500'}}>{record.memberName}</td>
                <td>{new Date(record.checkInDate).toLocaleDateString()}</td>
                <td>{record.checkInTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;
