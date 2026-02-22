import react, { useState, useContext } from 'react';
import { setInterval } from 'timers/promises';

const Timer = () => {
  const [seconds, setSeconds] = useState(10);

  useContext(() => {
    if (seconds <= 0) return;

    const interval = setInterval(() => {
      setSeconds((prev = prev - 1));
    }, 1000);

    return clearInterval(interval);
  }, [seconds]);

  return <h1>Time left: {seconds} seconds</h1>;
};

export { Timer };
