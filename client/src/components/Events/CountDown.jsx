import axios from "axios";
import React, { useEffect, useState } from "react";
import { server } from "../../server";

const CountDown = ({ data }) => {
  const calculateTimeLeft = () => {
    const difference = +new Date(data.end_Date) - +new Date();
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return null; // no time left
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    // When countdown ends → delete the event
    if (!timeLeft) {
      axios
        .delete(`${server}/event/delete-shop-event/${data._id}`)
        .then(() => console.log("Event deleted"))
        .catch((err) => console.error(err));
    }

    return () => clearInterval(timer);
  }, [data.end_Date, timeLeft]);

  if (!timeLeft) {
    return (
      <span className="shadow-green-500/50 text-[25px] font-bold">
        Time's up!
      </span>
    );
  }

  return (
    <div className="flex gap-2 text-[#d4d4d4] font-bold text-[20px]">
      <span>{timeLeft.days}d</span>
      <span>{timeLeft.hours}h</span>
      <span>{timeLeft.minutes}m</span>
      <span>{timeLeft.seconds}s</span>
    </div>
  );
};

export default CountDown;
