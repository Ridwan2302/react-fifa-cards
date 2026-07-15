import Player from './Player';
import players from './players';

function PlayersList() {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}
    >
      {players.map((player) => (
        <Player key={player.name} {...player} />
      ))}
    </div>
  );
}

export default PlayersList;
