import React, { useEffect, useState } from "react";

const Timer = ({ seconds, onTimeUp }) => {
  const [time, setTime] = useState(seconds);

  useEffect(() => {
    if (time === 0) {
      onTimeUp();
      return;
    }
    const interval = setInterval(() => setTime(time - 1), 1000);
    return () => clearInterval(interval);
  }, [time]);

  return (
    <div className="text-white text-lg font-medium mt-4">
      Time Left: {time}s
    </div>
  );
};

export default Timer;
