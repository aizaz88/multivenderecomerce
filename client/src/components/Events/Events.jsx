import React, { useEffect } from "react";
import styles from "../../styles/styles";
import EventCard from "./EventCard.jsx";
import { useSelector, useDispatch } from "react-redux";

const Events = () => {
  const { allEvents, isLoading } = useSelector((state) => state.events);
  return (
    <div>
      {!isLoading && (
        <div className={`${styles.section}`}>
          <div className={`${styles.heading}`}>
            <h1>Popular Event</h1>
          </div>
          <div className="grid w-full">
            {allEvents.length > 0 ? (
              <EventCard data={allEvents[0]} />
            ) : (
              <h5>No Events Yet!</h5>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
