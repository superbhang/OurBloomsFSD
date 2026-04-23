import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AddMember = () => {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    email: '',
    contact: '',
    additional_info: ''
  });
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.role.trim()) newErrors.role = 'Role is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!image) newErrors.image = 'Profile image is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const data = new FormData();
    Object.keys(formData).forEach(key => {
      data.append(key, formData[key]);
    });
    data.append('image', image);

    try {
      await axios.post('/api/members', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate('/view-members');
    } catch (error) {
      console.error('Error adding member:', error);
    }
  };

  return (
    <div>
      <h2>Add New Team Member</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p style={{color: 'red'}}>{errors.name}</p>}
        </div>

        <div>
          <input
            type="text"
            name="role"
            placeholder="Role"
            value={formData.role}
            onChange={handleChange}
          />
          {errors.role && <p style={{color: 'red'}}>{errors.role}</p>}
        </div>

        <div>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p style={{color: 'red'}}>{errors.email}</p>}
        </div>

        <div>
          <input
            type="text"
            name="contact"
            placeholder="Contact"
            value={formData.contact}
            onChange={handleChange}
          />
        </div>

        <div>
          <textarea
            name="additional_info"
            placeholder="Additional Information"
            value={formData.additional_info}
            onChange={handleChange}
            rows="4"
          />
        </div>

        <div>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
          {errors.image && <p style={{color: 'red'}}>{errors.image}</p>}
        </div>

        <button type="submit">Add Member</button>
      </form>
    </div>
  );
};

export default AddMember;