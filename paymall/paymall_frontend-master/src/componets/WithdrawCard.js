import { View, Text,StyleSheet} from 'react-native'
import React from 'react'
import {Button } from 'react-native-paper';
import DateTime from './DateTime';
import BankCardDetail from './BankCardDetail';

const WithdrawCard = ({r, acceptRecharge, rejectRecharge}) => {
  return (
    <View style={styles.container}>
      <Text>Amount: {r.amount}</Text>
      <Text>Time: <DateTime datetime={r.created_at}/></Text>
      <View>
        <BankCardDetail id={r.user} />
      </View>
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

export default WithdrawCard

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