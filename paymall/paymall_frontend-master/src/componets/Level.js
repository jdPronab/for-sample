import { View, Text, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import { DataTable } from 'react-native-paper';
import gameAxios from '../apis/game';

const Level = ({result}) => {
    const [users, setUsers] = useState([])
    
    useEffect(() => {
        if (result.length){
            setUsers([])
            result.map(r => {
                let id = r.referred
                gameAxios.get(`/user/${id}`)
                .then(res => {
                    setUsers(prev => [...prev, res.data])
                })
            })
        }
        
    }, [result])

  return (
    <DataTable style={styles.container}>
      <DataTable.Header style={styles.tableHeader}>
        <DataTable.Title style={styles.centerCell}>Id</DataTable.Title>
        <DataTable.Title style={styles.centerCell}>Phone Number</DataTable.Title>
      </DataTable.Header>
      {
        users.map((r, i) => {
          return (
            <DataTable.Row key={i}>
              <DataTable.Cell style={styles.centerCell}>{r.id}</DataTable.Cell>
              <DataTable.Cell style={styles.centerCell}>{r.phone_number}</DataTable.Cell>
            </DataTable.Row>
          )
        })
      }
    </DataTable>
  )
}

export default Level

const styles = StyleSheet.create({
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