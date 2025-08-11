import React, { useEffect, useState } from 'react';
import { useCountdown } from '../hooks/useCountdown';
import { View, Text } from 'react-native';


const ShowCounter = ({ days, hours, minutes, seconds }) => {
    return (
      <View>
        <Text>{minutes} : {seconds}</Text>
      </View>
    );
};

const remainingDays = (timeRemaining) => (
  Math.floor(timeRemaining / (1000 * 60 * 60 * 24))
);
const remainingHours = (timeRemaining) => (
  Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
);
const remainingMinutes = (timeRemaining) => (
  Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60))
);
const remainingSeconds = (timeRemaining) => (
  Math.floor((timeRemaining % (1000 * 60)) / 1000)
);

const CountdownTimer = ({ targetDate, disabledCallback, enabledCallback, reloadTimerCallback }) => {
  const countDown = useCountdown(targetDate);

  useEffect(() => {
    //runs every time countDown changes (every second)
    const thirtySeconds = 30000; //in milliseconds
    const twentyEightSeconds = 28000;
    if (countDown <= 0) {
      reloadTimerCallback();
      enabledCallback();
    } else if (countDown < thirtySeconds){ // && countDown > twentyEightSeconds) {
      disabledCallback();
    }
  }, [countDown]);

  return (
    <ShowCounter
      days={remainingDays(countDown)}
      hours={remainingHours(countDown)}
      minutes={remainingMinutes(countDown)}
      seconds={remainingSeconds(countDown)}
    />
  );
};

export default CountdownTimer; 