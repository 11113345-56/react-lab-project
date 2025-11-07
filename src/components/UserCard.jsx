import React from 'react';
import './UserCard.css'; // This links to your styling file

function UserCard({ name, role, avatar }) {
  return (
    <div className="user-card">
      <img src={avatar} alt={`${name}'s avatar`} className="avatar" />
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  );
}

export default UserCard;
