import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';
import { FiTrash2, FiPlus, FiUserPlus } from 'react-icons/fi';

const Classes = () => {
  const [classes, setClasses] = useState([]);
  const [members, setMembers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    className: '', trainer: '', date: '', time: '', maxMembers: ''
  });

  const fetchClasses = async () => {
    const res = await api.get('/classes');
    setClasses(res.data);
  };

  const fetchMembers = async () => {
    const res = await api.get('/members');
    setMembers(res.data);
  };

  useEffect(() => {
    fetchClasses();
    fetchMembers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/classes', formData);
      toast.success('Fitness class created!');
      setShowModal(false);
      setFormData({ className: '', trainer: '', date: '', time: '', maxMembers: '' });
      fetchClasses();
    } catch (err) {
      toast.error('Error creating class.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this class?')) {
      try {
        await api.delete(`/classes/${id}`);
        toast.success('Class deleted!');
        fetchClasses();
      } catch (err) {
        toast.error('Error deleting class.');
      }
    }
  };

  const handleEnroll = async (classId, memberId) => {
    if (!memberId) return;
    try {
      await api.post(`/classes/${classId}/enroll`, { memberId });
      fetchClasses();
      toast.success('Member enrolled successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error enrolling member');
    }
  };

  return (
    <div>
      <div className="header-actions">
        <h1>Fitness Classes</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <FiPlus style={{marginRight: '5px'}}/> Create Class
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Class Name</th>
              <th>Trainer</th>
              <th>Date</th>
              <th>Time</th>
              <th>Enrolled / Max</th>
              <th>Assign Member</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {classes.length === 0 ? (
              <tr>
                <td colSpan="7" style={{textAlign: 'center', padding: '40px', color: 'var(--text-muted)'}}>
                  No fitness classes scheduled.
                </td>
              </tr>
            ) : classes.map(cls => (
              <tr key={cls._id}>
                <td style={{fontWeight: '500'}}>{cls.className}</td>
                <td>{cls.trainer}</td>
                <td>{new Date(cls.date).toLocaleDateString()}</td>
                <td>{cls.time}</td>
                <td>{cls.enrolledMembers.length} / {cls.maxMembers}</td>
                <td>
                  <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                    <FiUserPlus color="var(--text-muted)"/>
                    <select 
                      className="form-control" 
                      onChange={(e) => {
                        handleEnroll(cls._id, e.target.value);
                        e.target.value = "";
                      }}
                      style={{ padding: '6px', width: 'auto' }}
                      defaultValue=""
                    >
                      <option value="" disabled>Select Member</option>
                      {members.map(m => (
                        <option key={m._id} value={m._id}>{m.name}</option>
                      ))}
                    </select>
                  </div>
                </td>
                <td>
                  <button className="btn btn-danger" style={{padding: '6px 10px'}} onClick={() => handleDelete(cls._id)}>
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Create Class</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Class Name</label>
                <input className="form-control" value={formData.className} onChange={e => setFormData({...formData, className: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Trainer</label>
                <input className="form-control" value={formData.trainer} onChange={e => setFormData({...formData, trainer: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input type="date" className="form-control" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Time</label>
                <input type="time" className="form-control" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Max Members</label>
                <input type="number" className="form-control" value={formData.maxMembers} onChange={e => setFormData({...formData, maxMembers: e.target.value})} required />
              </div>
              <button type="submit" className="btn btn-primary" style={{width: '100%'}}>Save</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Classes;
