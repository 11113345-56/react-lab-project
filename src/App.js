// src/App.js
import React from 'react';
import './App.css';
import UserCard from './components/UserCard';
import Counter from './components/Counter';
import GreetingForm from './components/GreetingForm';

function App() {
  return (
    <div className="App">
      <UserCard
        name="Abwa"
        role="React Developer"
        avatar="https://via.placeholder.com/100"
      />
      <UserCard
        name="Lyton"
        role="UI Designer"
        avatar="https://via.placeholder.com/100"
      />
      <UserCard
        name="Kalete"
        role="Backend Engineer"
        avatar="https://via.placeholder.com/100"
      />
      <Counter />
      <GreetingForm />
    </div>
  );
}

export default App;
