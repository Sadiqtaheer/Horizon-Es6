import React from 'react';

const ActionButtons = ({ sortByDuration, showTop3Players }) => (
  <div className="flex gap-2 my-4">
    <button onClick={sortByDuration} className="bg-purple-600 px-4 py-2 rounded">Sort by Duration</button>
    <button onClick={showTop3Players} className="bg-green-600 px-4 py-2 rounded">Top 3 Players</button>
  </div>
);

export default ActionButtons;
