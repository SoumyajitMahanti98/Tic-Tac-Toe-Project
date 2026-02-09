import React from "react";

const Log = ({ turns }) => {
  return (
    <React.Fragment>
      <ol id="log">
        {turns.map((turn, index) => {
          return (
            <li key={`${turn.square.row} ${turn.square.col} ${index}`}>
              Player {turn.player} selected {turn.square.row}, {turn.square.col}
            </li>
          );
        })}
      </ol>
    </React.Fragment>
  );
};
export default Log;
