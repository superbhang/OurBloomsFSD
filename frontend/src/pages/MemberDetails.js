import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const MemberDetails = () => {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchMember = useCallback(async () => {
    try {
      const response = await axios.get(`/api/members/${id}`);
      setMember(response.data);
    } catch (error) {
      console.error('Error fetching member:', error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchMember();
  }, [fetchMember]);

  if (loading) return <div>Loading...</div>;
  if (!member) return <div>Member not found</div>;

  return (
    <div className="member-details">
      <Link to="/view-members">
        <button>Back to Members</button>
      </Link>
      <h2>{member.name}</h2>
      {member.image && (
        <img src={`http://localhost:5001/${member.image}`} alt={member.name} />
      )}
      <p><strong>Role:</strong> {member.role}</p>
      <p><strong>Email:</strong> {member.email}</p>
      {member.contact && <p><strong>Contact:</strong> {member.contact}</p>}
      {member.additional_info && <p><strong>Additional Info:</strong> {member.additional_info}</p>}
      <p><strong>Joined:</strong> {new Date(member.created_at).toLocaleDateString()}</p>
    </div>
  );
};

export default MemberDetails;