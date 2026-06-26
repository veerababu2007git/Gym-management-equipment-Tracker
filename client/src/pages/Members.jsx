import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';
import { FiEdit2, FiTrash2, FiCamera, FiPlus } from 'react-icons/fi';

const Members = () => {
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', membershipPlan: '', joinDate: '', expiryDate: '', status: 'Active'
  });
  const [editId, setEditId] = useState(null);

  const fetchMembers = async () => {
    const res = await api.get('/members');
    setMembers(res.data);
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/members/${editId}`, formData);
        toast.success('Member updated successfully!');
      } else {
        await api.post('/members', formData);
        toast.success('Member added successfully!');
      }
      setShowModal(false);
      setFormData({ name: '', email: '', phone: '', membershipPlan: '', joinDate: '', expiryDate: '', status: 'Active' });
      setEditId(null);
      fetchMembers();
    } catch (err) {
      toast.error('Failed to save member.');
    }
  };

  const handleEdit = (member) => {
    setFormData({
      name: member.name, email: member.email, phone: member.phone, 
      membershipPlan: member.membershipPlan, 
      joinDate: member.joinDate.split('T')[0], 
      expiryDate: member.expiryDate.split('T')[0], 
      status: member.status
    });
    setEditId(member._id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      try {
        await api.delete(`/members/${id}`);
        toast.success('Member deleted!');
        fetchMembers();
      } catch (err) {
        toast.error('Error deleting member.');
      }
    }
  };

  const handleCheckIn = async (member) => {
    try {
      await api.post('/attendance', { memberId: member._id });
      toast.success(`${member.name} checked in successfully!`);
    } catch (err) {
      toast.error('Error checking in.');
    }
  };

  const filteredMembers = members.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="header-actions">
        <h1>Members</h1>
        <input 
          type="text" 
          placeholder="Search members..." 
          className="search-input"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button className="btn btn-primary" onClick={() => {
          setEditId(null);
          setFormData({ name: '', email: '', phone: '', membershipPlan: '', joinDate: '', expiryDate: '', status: 'Active' });
          setShowModal(true);
        }}><FiPlus style={{marginRight: '5px'}}/> Add Member</button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Member</th>
              <th>Contact Info</th>
              <th>Plan</th>
              <th>Status</th>
              <th>Actions</th>
              <th>QR Check-In</th>
            </tr>
          </thead>
          <tbody>
            {filteredMembers.length === 0 ? (
              <tr>
                <td colSpan="6" style={{textAlign: 'center', padding: '40px', color: 'var(--text-muted)'}}>
                  No members found.
                </td>
              </tr>
            ) : filteredMembers.map(member => (
              <tr key={member._id}>
                <td>
                  <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                    <img 
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=random&color=fff&rounded=true`} 
                      alt={member.name} 
                      style={{width: '40px', height: '40px', borderRadius: '50%'}} 
                    />
                    <div style={{fontWeight: '500'}}>{member.name}</div>
                  </div>
                </td>
                <td>
                  <div style={{fontSize: '0.9rem'}}>{member.email}</div>
                  <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>{member.phone}</div>
                </td>
                <td>{member.membershipPlan}</td>
                <td>
                  <span className={`badge ${member.status === 'Active' ? 'badge-active' : 'badge-expired'}`}>
                    {member.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-primary" style={{marginRight: '8px', padding: '6px 10px'}} onClick={() => handleEdit(member)}>
                    <FiEdit2 />
                  </button>
                  <button className="btn btn-danger" style={{padding: '6px 10px'}} onClick={() => handleDelete(member._id)}>
                    <FiTrash2 />
                  </button>
                </td>
                <td>
                  <button className="btn btn-success" style={{padding: '6px 12px'}} onClick={() => handleCheckIn(member)}>
                    <FiCamera style={{marginRight: '5px'}}/> Scan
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
              <h2>{editId ? 'Edit Member' : 'Add Member'}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input className="form-control" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" className="form-control" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input className="form-control" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Membership Plan</label>
                <input className="form-control" value={formData.membershipPlan} onChange={e => setFormData({...formData, membershipPlan: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Join Date</label>
                <input type="date" className="form-control" value={formData.joinDate} onChange={e => setFormData({...formData, joinDate: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Expiry Date</label>
                <input type="date" className="form-control" value={formData.expiryDate} onChange={e => setFormData({...formData, expiryDate: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select className="form-control" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                  <option value="Active">Active</option>
                  <option value="Expired">Expired</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary" style={{width: '100%'}}>Save</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Members;
