import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import useAxios from '../hooks/useAxios';
import gameAxios from '../apis/game';
import { DataTable } from 'react-native-paper';
import DateTime from '../componets/DateTime';

const TransactionsScreen = ({route}) => {
  const [recharges, rError, rLoading, rFetch] = useAxios({
    axiosInstance: gameAxios,
    method: "GET",
    url: "/recharge/",
  })
  const [withdraws, wError, wLoading, wFetch] = useAxios({
    axiosInstance: gameAxios,
    method: "GET",
    url: "/withdraw/",
  })

  const btns = ['Recharge', 'Withdraw']
  const [screen, setScreen] = useState('Recharge')


  return (
    <View>

      <View style={{flexDirection: 'row'}}>
        { btns.map(value =>  (
            <TouchableOpacity 
                style={
                  [{
                    backgroundColor: 
                      screen === value ? '#787877' : '#ffe'
                  }, styles.pbtn]}
                  key={value}
                  onPress={() => setScreen(value)}
            >
              <Text style={[{color: '#000'}]}>{value}</Text>
            </TouchableOpacity>
            ))}
      </View>
      <View>
        {
          screen == 'Recharge' ? 
          <DataTable style={styles.container}>
            <DataTable.Header style={styles.tableHeader}>
              <DataTable.Title style={styles.centerCell}>Amount</DataTable.Title>
              <DataTable.Title style={styles.centerCell}>UPI Ref</DataTable.Title>
              <DataTable.Title style={styles.centerCell}>Status</DataTable.Title>
              <DataTable.Title style={styles.centerCell}>Date</DataTable.Title>
            </DataTable.Header>
            {
              recharges.map((r, i) => {
                return (
                  <DataTable.Row key={i}>
                    <DataTable.Cell style={styles.centerCell}>{r.amount}</DataTable.Cell>
                    <DataTable.Cell style={styles.centerCell}>{r.upi_ref}</DataTable.Cell>
                    <DataTable.Cell style={styles.centerCell}>{r.accepted == r.rejected ? "Processing" : r.accepted ? "Accepted" : "Rejected"}</DataTable.Cell>
                    <DataTable.Cell style={styles.centerCell}><DateTime datetime={r.created_at}/></DataTable.Cell>
                  </DataTable.Row>
                )
              })
            }
          </DataTable>
          :
          screen == 'Withdraw' ? 
          <DataTable style={styles.container}>
            <DataTable.Header style={styles.tableHeader}>
              <DataTable.Title style={styles.centerCell}>Amount</DataTable.Title>
              <DataTable.Title style={styles.centerCell}>UPI Ref</DataTable.Title>
              <DataTable.Title style={styles.centerCell}>Status</DataTable.Title>
              <DataTable.Title style={styles.centerCell}>Date</DataTable.Title>
            </DataTable.Header>
            {
              withdraws.map((r, i) => {
                return (
                  <DataTable.Row key={i}>
                    <DataTable.Cell style={styles.centerCell}>{r.amount}</DataTable.Cell>
                    <DataTable.Cell style={styles.centerCell}>{r.upi_ref}</DataTable.Cell>
                    <DataTable.Cell style={styles.centerCell}>{r.accepted == r.rejected ? "Processing" : r.accepted ? "Accepted" : "Rejected"}</DataTable.Cell>
                    <DataTable.Cell style={styles.centerCell}><DateTime datetime={r.created_at}/></DataTable.Cell>
                  </DataTable.Row>
                )
              })
            }
          </DataTable>
          : ''
        
        }
      </View>
    </View>
  )
}

export default TransactionsScreen

const styles = StyleSheet.create({
  pbtn: {
    width: 80,
    height: 40,

    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',

    borderRadius: 10,
  },

  container: {
    flex: 1,
  },
  tableHeader: {
    backgroundColor: '#DCDCDC',
  },

  centerCell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  }
});