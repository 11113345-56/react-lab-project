// src/components/GreetingForm.jsx
import React, { useState } from 'react';

function GreetingForm() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [greeting, setGreeting] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setGreeting(`Hello, ${name}! You are ${age} years old.`);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '30px' }}>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: '8px', fontSize: '16px' }}
        />
        <input
          type="number"
          placeholder="Enter your age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          style={{ padding: '8px', fontSize: '16px', marginLeft: '10px' }}
        />
        <button type="submit" style={{ marginLeft: '10px', padding: '8px 12px' }}>
          Greet Me
        </button>
      </form>
      {greeting && <h2>{greeting}</h2>}
    </div>
  );
}

export default GreetingForm;
