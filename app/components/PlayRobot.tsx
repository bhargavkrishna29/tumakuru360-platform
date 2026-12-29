'use client';

import { Robot, useActs } from './Robot';
import { T } from './T';

/** A large robot that does a trick each time it is tapped. */
export function PlayRobot() {
  const { act, trick } = useActs();
  return (
    <button type="button" className="play-robot" onClick={trick}>
      <Robot key={act.n} act={act.name} />
      <span className="bot-hidden"><T en="Play with the robot" kn="ರೋಬೋಟ್ ಜೊತೆ ಆಡಿ" /></span>
    </button>
  );
}
