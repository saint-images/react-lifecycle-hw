import type { Clock } from "../types.ts";
import { useEffect, useState } from "react";

type ClockComponentProps = {
  clock: Clock;
  onCloseClick: () => void;
};

type HandRotations = {
  hour: number;
  minute: number;
  second: number;
};

function getRotationsForTime(time: Date | null): HandRotations {
  if (!time) {
    return {
      hour: 0,
      minute: 0,
      second: 0,
    };
  }

  const baseRotation = 180;
  const clockSize = 360;
  let hour = time.getUTCHours();
  const minute = time.getUTCMinutes();
  const second = time.getUTCSeconds();

  if (hour >= 12) {
    hour = hour - 12;
  }

  return {
    hour: baseRotation + (clockSize / 12 * hour) + (clockSize / 12 * (minute / 60)),
    minute: baseRotation + (clockSize / 60 * minute) + (clockSize / 3600 * second),
    second: baseRotation + (clockSize / 60 * second),
  };
}

function getAdjustedTime(hourOffset: number): Date {
  const utcTimestamp = Date.now();
  return new Date(utcTimestamp + (hourOffset * 60 * 60 * 1000));
}

function ClockComponent({ clock, onCloseClick }: ClockComponentProps) {
  const [time, setTime] = useState<Date | null>(getAdjustedTime(clock.timezone));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getAdjustedTime(clock.timezone));
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [clock.timezone]);

  return (
    <div className="clock">
      <h3 className="clock__title">{clock.name}</h3>
      <span
        className="clock__close"
        onClick={onCloseClick}
      />
      <div className="clock__body">
        <div className="clock__face">
          <div
            className="clock__hand clock__hour-hand"
            style={{transform: `rotate(${getRotationsForTime(time).hour}deg)`}}
          />
          <div
            className="clock__hand clock__minute-hand"
            style={{transform: `rotate(${getRotationsForTime(time).minute}deg)`}}
          />
          <div
            className="clock__hand clock__second-hand"
            style={{transform: `rotate(${getRotationsForTime(time).second}deg)`}}
          />
          <div className="clock__pin" />
        </div>
      </div>
    </div>
  );
};

export {ClockComponent};