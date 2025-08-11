import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import ColorBall from './ColorBall'
import ColorNumber from './ColorNumber'

const nums = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

const OrderCard = ({order}) => {
  return (
    <View style={style.card}>
      <Text>Period ID: {order.gameid}</Text>
      <Text>Bet: {nums.includes(order.bet_for) ? order.bet_for : <ColorBall color={order.bet_for}/>}</Text>
      <View style={{flexDirection: 'row'}}>
        <Text>Amount: </Text>
        <View >
          <Text style={{color: 'green'}}>{order.bet_price}</Text>
          <Text style={{color: 'red'}}>{order.win_price}</Text>
        </View> 
      </View>
      <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
        <ColorNumber color={order.winner_color} number={order.winner_number}/>
        <ColorBall color={order.winner_color}/>
      </View>
     </View>
  )
}

export default OrderCard

const style = StyleSheet.create({
  card: {
    padding: 20,
  }
})