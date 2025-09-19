import React, { useState } from 'react';

const PlayerForm = ({ onAddPlayer }) => {
  const [name, setName] = useState("");
  const [duration, setDuration] = useState("");
  const [score, setScore] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !duration || !score) return;
    onAddPlayer(name, Number(duration), Number(score));
    setName(""); setDuration(""); setScore("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" className="p-2 text-black rounded" />
      <input type="number" value={duration} onChange={e => setDuration(e.target.value)} placeholder="Duration" className="p-2 text-black rounded" />
      <input type="number" value={score} onChange={e => setScore(e.target.value)} placeholder="Score" className="p-2 text-black rounded" />
      <button type="submit" className="px-4 py-2 bg-indigo-600 rounded">Add</button>
    </form>
  );
};

export default PlayerForm;
