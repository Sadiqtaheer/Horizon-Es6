import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import PlayerForm from './components/PlayerForm';
import PlayerTable from './components/PlayerTable';
import ActionButtons from './components/ActionButtons';
import Notification from './components/Notification';

const App = () => {
  const [players, setPlayers] = useState([]);
  const [notification, setNotification] = useState(null);
  const [idCounter, setIdCounter] = useState(6);

  // Using const + arrow functions + objects
  useEffect(() => {
    const samplePlayers = [
      { id: 1, name: "Steven", score: 450, duration: 45 },
      { id: 2, name: "Emanuel", score: 550, duration: 38 },
      { id: 3, name: "Evans", score: 350, duration: 52 },
      { id: 4, name: "Stella", score: 250, duration: 41 },
      { id: 5, name: "David", score: 150, duration: 35 },
    ];
    setPlayers(samplePlayers);
  }, []);

  const showNotification = (message, type = "info") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const addPlayer = (name, duration, score) => {
    if (players.some(p => p.name.toLowerCase() === name.toLowerCase())) {
      return showNotification("Player already exists!", "error");
    }
    const newPlayer = { id: idCounter, name, duration, score };
    setPlayers([...players, newPlayer]);
    setIdCounter(idCounter + 1);
    showNotification(`Player ${name} added successfully!`, "success");
  };

  const removePlayer = (id) => {
    const updated = players.filter(p => p.id !== id);
    setPlayers(updated);
    showNotification("Player removed!", "info");
  };

  const sortByDuration = () => {
    const sorted = [...players].sort((a, b) => b.duration - a.duration);
    setPlayers(sorted);
    showNotification("Sorted by Duration!", "info");
  };

  const showTop3Players = () => {
    const top3 = [...players]
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
    setPlayers(top3);
    showNotification("Showing Top 3 players!", "success");
  };

  // Retry helper with ES6 async/await
  const retry = async (fn, retries = 3) => {
    for (let i = 0; i < retries; i++) {
      try {
        return await fn();
      } catch (err) {
        if (i === retries - 1) throw err;
      }
    }
  };

  return (
    <div className="p-6">
      <Header />
      <PlayerForm onAddPlayer={addPlayer} />
      <PlayerTable players={players} onRemove={removePlayer} />
      <ActionButtons
        sortByDuration={sortByDuration}
        showTop3Players={showTop3Players}
      />
      {notification && (
        <Notification message={notification.message} type={notification.type} />
      )}
    </div>
  );
};

export default App;
