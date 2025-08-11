import { View, Text } from 'react-native'
import React from 'react'
import {Button } from 'react-native-paper';
import DateTime from './DateTime';
import { StyleSheet } from 'react-native';

const DataCard = ({r, acceptRecharge, rejectRecharge}) => {
  return (
    <View style={styles.container}>
      <Text>Amount: {r.amount}</Text>
      <Text>UPI Ref: {r.upi_ref}</Text>
      <Text>Time: <DateTime datetime={r.created_at}/></Text>
      <View style={styles.containerBtn}>
        <Button mode="contained" style={[styles.acceptBtn]} onPress={() => acceptRecharge(r.id)}>
            Accept
        </Button>
        <Button mode="contained" style={[styles.rejectBtn]} onPress={() => rejectRecharge(r.id)}>
            Reject {r.id}
        </Button>
      </View>
      
    </View>
  )
}

export default DataCard

const styles = StyleSheet.create({
    container: {
        marginVertical: 10,
        alignItems: 'center'
    },
    containerBtn: {
        marginVertical: 10,
        flexDirection: 'row'
    },
    actionBtn: {
        padding: 10,
        borderRadius: 0,
        color: 'white',
      },
      acceptBtn: {
        backgroundColor: 'green',
        color: 'white',
        marginHorizontal: 5,
      },
      rejectBtn: {
        backgroundColor: 'red',
        color: 'white',
        marginHorizontal: 5,
      },
})