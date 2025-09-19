import React from 'react';

const PlayerTable = ({ players, onRemove }) => (
  <table className="w-full border">
    <thead>
      <tr>
        <th>Name</th>
        <th>Duration</th>
        <th>Score</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {players.map(player => (
        <tr key={player.id}>
          <td>{player.name}</td>
          <td>{player.duration}</td>
          <td>{player.score}</td>
          <td>
            <button onClick={() => onRemove(player.id)} className="bg-red-500 px-2 py-1 rounded">Remove</button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default PlayerTable;
