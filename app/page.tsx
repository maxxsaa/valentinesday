"use client";

import { useState, useCallback } from "react";

export default function ValentinePage() {
  const [saidYes, setSaidYes] = useState(false);
  const [noHasTeleported, setNoHasTeleported] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 50, y: 52 });

  const handleNoClick = useCallback(() => {
    setNoHasTeleported(true);
    setNoPosition({
      x: 8 + Math.random() * 84,
      y: 10 + Math.random() * 80,
    });
  }, []);

  const handleYesClick = useCallback(() => {
    setSaidYes(true);
  }, []);

  return (
    <main className="page">
      <section className="hero">
        {!saidYes ? (
          <>
            <div className="gif-placeholder gif-top">
              <img
                src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExdnc0NDJoZG9iMXE0ZTkzMmpvczJwOXNqcWprMm12emY3ZDY3OGNmNiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/2ICLbTm10MlnHKK1TX/giphy.gif"
                alt=""
                className="gif-img"
              />
            </div>
            <h1 className="question">
              Croquette, tu veux être ma valentine?
            </h1>
            <div className="buttons-wrapper">
              <button
                type="button"
                className="btn btn-yes"
                onClick={handleYesClick}
              >
                Oui
              </button>
              <button
                type="button"
                className="btn btn-no btn-no-teleport"
                onClick={handleNoClick}
                style={
                  noHasTeleported
                    ? {
                        position: "fixed",
                        left: `${noPosition.x}%`,
                        top: `${noPosition.y}%`,
                        transform: "translate(-50%, -50%)",
                      }
                    : undefined
                }
              >
                Non
              </button>
            </div>
          </>
        ) : (
          <div className="success">
            <p className="success-message">On se rattrape le 17 alors 😌</p>
            <div className="gif-placeholder gif-success">
              <img
                src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExaTF4bnVnbDNlc2FocWtyaWh4ZW9xc2k1Z3YxZ3FyazgxazEzcjc2NiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/aHeU3XuJD5aC1fBvTa/giphy.gif"
                alt=""
                className="gif-img"
              />
            </div>
          </div>
        )}

        {!saidYes && (
          <div className="gif-placeholder gif-bottom">
            {/* Optional: <img src="/decor.gif" alt="" className="gif-img" /> */}
          </div>
        )}
      </section>
    </main>
  );
}
