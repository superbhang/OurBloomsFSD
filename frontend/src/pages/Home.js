import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <header>
        <h1>Student Team Members Management</h1>
        <p>Welcome to our team management application</p>
      </header>
      <nav>
        <Link to="/add-member">
          <button>Add Member</button>
        </Link>
        <Link to="/view-members">
          <button>View Members</button>
        </Link>
      </nav>
    </div>
  );
};

export default Home;