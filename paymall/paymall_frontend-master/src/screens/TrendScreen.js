import React, { useEffect } from 'react';
import {
  View,
  Text,
} from 'react-native';

const TrendScreen = ({route}) => {

  useEffect(() => {
    alert(route.params ? JSON.stringify(route.params, 5) : 'no params')
  }, )

  return (
    <View>
      <Text></Text>
    </View>
  )
}

export default TrendScreen