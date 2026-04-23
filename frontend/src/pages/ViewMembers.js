import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const ViewMembers = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await axios.get('/api/members');
      setMembers(response.data);
    } catch (error) {
      console.error('Error fetching members:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Team Members</h2>
      <Link to="/">
        <button>Back to Home</button>
      </Link>
      <div className="members-grid">
        {members.map(member => (
          <div key={member._id} className="member-card">
            {member.image && (
              <img src={`http://localhost:5001/${member.image}`} alt={member.name} />
            )}
            <h3>{member.name}</h3>
            <p>{member.role}</p>
            <Link to={`/member/${member._id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewMembers;