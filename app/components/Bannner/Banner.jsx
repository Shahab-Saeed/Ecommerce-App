"use client";
import React, { useEffect, useState } from "react";

const Banner = () => {
  const initialtime = 5 * 60 * 60;
  const [timeleft, settimeleft] = useState(initialtime);

  // ✅ Load from localStorage only on client
  useEffect(() => {
    const storedTime = localStorage.getItem("remainingtime");
    if (storedTime && parseInt(storedTime, 10) > 0) {
      settimeleft(parseInt(storedTime, 10));
    }
  }, []);

  // ✅ Timer logic (proper place)
  useEffect(() => {
    if (timeleft <= 0) return;

    const timer = setInterval(() => {
      settimeleft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          localStorage.setItem("remainingtime", 0);
          return 0;
        }

        const remaining = prev - 1;
        localStorage.setItem("remainingtime", remaining);
        return remaining;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeleft]);

  // ✅ Pure formatting function (no hooks inside)
  const formatTime = (time) => {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = Math.floor(time % 60);

    return {
      hours: String(hours).padStart(2, "0"),
      minutes: String(minutes).padStart(2, "0"),
      seconds: String(seconds).padStart(2, "0"),
    };
  };

  const { hours, minutes, seconds } = formatTime(timeleft);

  return (
    <section
      className="h-[60vh] mt-[14vh] bg-cover bg-top"
      style={{ backgroundImage: "url('/banner.jpg')" }}
    >
      <div className="max-w-[1100px] flex justify-center flex-col h-100 gap-3 mx-auto px-12">
        <h1 className="text-red-600 text-9xl uppercase font-bold tracking-tight">
          Big Sale
        </h1>

        <h2 className="text-zinc-800 text-3xl">
          Up to 50% OFF - Limited Time Only
        </h2>

        <div className="text-6xl font-bold text-zinc-800 flex gap-x-3 mt-5">
          <span className="text-white bg-zinc-800 p-3">{hours}</span>:
          <span className="text-white bg-zinc-800 p-3">{minutes}</span>:
          <span className="text-white bg-zinc-800 p-3">{seconds}</span>
        </div>
      </div>
    </section>
  );
};

export default Banner;
