import { View, Text } from 'react-native'
import React from 'react'

function padTo2Digits(num) {
    return num.toString().padStart(2, '0');
  }
  
function formatDate(datetime) {
    let date = new Date(datetime)
    let hours = date.getHours()
    let AmOrPm = hours >= 12 ? 'pm' : 'am';
    hours = (hours % 12) || 12;
return (
    [
    date.getFullYear(),
    padTo2Digits(date.getMonth() + 1),
    padTo2Digits(date.getDate()),
    ].join('-') +
    ' ' +
    [
    padTo2Digits(hours),
    padTo2Digits(date.getMinutes()),
    ].join(':') + 
    ' ' + AmOrPm
);
}

const DateTime = ({datetime}) => {
    
  return (
    <Text>{formatDate(datetime)}</Text>
  )
}

export default DateTime