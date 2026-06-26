import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';
import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';

const Equipment = () => {
  const [equipment, setEquipment] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '', category: '', purchaseDate: '', maintenanceDate: '', status: 'Good'
  });
  const [editId, setEditId] = useState(null);

  const fetchEquipment = async () => {
    const res = await api.get('/equipment');
    setEquipment(res.data);
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/equipment/${editId}`, formData);
        toast.success('Equipment updated!');
      } else {
        await api.post('/equipment', formData);
        toast.success('Equipment added!');
      }
      setShowModal(false);
      setFormData({ name: '', category: '', purchaseDate: '', maintenanceDate: '', status: 'Good' });
      setEditId(null);
      fetchEquipment();
    } catch (err) {
      toast.error('Failed to save equipment.');
    }
  };

  const handleEdit = (item) => {
    setFormData({
      name: item.name, category: item.category, 
      purchaseDate: item.purchaseDate.split('T')[0], 
      maintenanceDate: item.maintenanceDate.split('T')[0], 
      status: item.status
    });
    setEditId(item._id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this equipment?')) {
      try {
        await api.delete(`/equipment/${id}`);
        toast.success('Equipment deleted!');
        fetchEquipment();
      } catch (err) {
        toast.error('Error deleting equipment.');
      }
    }
  };

  const isMaintenanceDue = (date) => {
    return new Date(date) < new Date();
  };

  return (
    <div>
      <div className="header-actions">
        <h1>Equipment Management</h1>
        <button className="btn btn-primary" onClick={() => {
          setEditId(null);
          setFormData({ name: '', category: '', purchaseDate: '', maintenanceDate: '', status: 'Good' });
          setShowModal(true);
        }}><FiPlus style={{marginRight: '5px'}}/> Add Equipment</button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Purchase Date</th>
              <th>Maintenance Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {equipment.length === 0 ? (
              <tr>
                <td colSpan="6" style={{textAlign: 'center', padding: '40px', color: 'var(--text-muted)'}}>
                  No equipment found.
                </td>
              </tr>
            ) : equipment.map(item => (
              <tr key={item._id} className={isMaintenanceDue(item.maintenanceDate) ? 'needs-service-row' : ''}>
                <td style={{fontWeight: '500'}}>{item.name}</td>
                <td>{item.category}</td>
                <td>{new Date(item.purchaseDate).toLocaleDateString()}</td>
                <td style={{ color: isMaintenanceDue(item.maintenanceDate) ? 'red' : 'inherit', fontWeight: isMaintenanceDue(item.maintenanceDate) ? 'bold' : 'normal' }}>
                  {new Date(item.maintenanceDate).toLocaleDateString()}
                </td>
                <td>
                  <span className={`badge ${item.status === 'Good' ? 'badge-active' : 'badge-needs-service'}`}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <button className="btn btn-primary" style={{marginRight: '8px', padding: '6px 10px'}} onClick={() => handleEdit(item)}>
                    <FiEdit2 />
                  </button>
                  <button className="btn btn-danger" style={{padding: '6px 10px'}} onClick={() => handleDelete(item._id)}>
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
              <h2>{editId ? 'Edit Equipment' : 'Add Equipment'}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>&times;</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input className="form-control" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Category</label>
                <input className="form-control" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Purchase Date</label>
                <input type="date" className="form-control" value={formData.purchaseDate} onChange={e => setFormData({...formData, purchaseDate: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Maintenance Date</label>
                <input type="date" className="form-control" value={formData.maintenanceDate} onChange={e => setFormData({...formData, maintenanceDate: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select className="form-control" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                  <option value="Good">Good</option>
                  <option value="Needs Service">Needs Service</option>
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

export default Equipment;
