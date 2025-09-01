import React, { useState, useEffect, useRef } from "react";

function SecondsCounter({ start = 0, countdown = false, alertAt = null }) {
  const [seconds, setSeconds] = useState(start);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => {
        const next = countdown ? prev - 1 : prev + 1;
        if (alertAt !== null && next === alertAt) {
          alert(`Se alcanzó el tiempo: ${alertAt} segundos`);
        }
        if (countdown && next < 0) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [countdown, alertAt]);

  const stop = () => clearInterval(intervalRef.current);
  const reset = () => setSeconds(start);
  const resume = () => {
    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => (countdown ? prev - 1 : prev + 1));
      }, 1000);
    }
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", fontSize: "2rem" }}>
        <i className="fa fa-clock-o" aria-hidden="true" style={{ marginRight: "10px" }}></i>
        <span>{seconds} segundos</span>
      </div>
      <button onClick={stop}>Parar</button>
      <button onClick={reset}>Reiniciar</button>
      <button onClick={resume}>Reanudar</button>
    </div>
  );
}

export default SecondsCounter;