import React from "react";

const GameOver = ({ winner, onRestart }) => {
  return (
    <React.Fragment>
      <div id="game-over">
        <h2>Game Over!</h2>
        {winner && <p>{winner} won!</p>}
        {!winner && <p>It's a draw!</p>}
        <br />
        <p>
          <button onClick={onRestart}>Rematch!</button>
        </p>
      </div>
    </React.Fragment>
  );
};

export default GameOver;
