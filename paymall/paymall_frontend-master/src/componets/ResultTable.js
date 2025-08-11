import React, { useEffect, useState } from 'react';
import { 
  StyleSheet, 
  View,
  TouchableOpacity,
  Text,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { DataTable } from 'react-native-paper';
import gameAxios from '../apis/game';
import ColorBall from './ColorBall';
import ColorNumber from './ColorNumber';

  
const ResultTable = ({reload}) => {
  const [result, setResult] =  useState([])
  const [pagi, setPagi] = useState(null)

  useEffect(() => {
    fetch('/pageresult/')
  }, [reload])

  const fetch = (pageurl) => {
    gameAxios.get(`${pageurl}`)
    .then(res => {
      console.log(res.data)
      setPagi(res.data)
      setResult(res.data.data)
    })
  }

  return (
    <View style={{flex: 1}}>
      <DataTable style={styles.container}>
        <DataTable.Header style={styles.tableHeader}>
          <DataTable.Title style={[styles.centerCell, {flex: 3}]}>Period</DataTable.Title>
          <DataTable.Title style={[styles.centerCell, {flex: 2}]}>Price</DataTable.Title>
          <DataTable.Title style={styles.centerCell}>Number</DataTable.Title>
          <DataTable.Title style={styles.centerCell}>Color</DataTable.Title>
        </DataTable.Header>
        {
          result.map((r, i) => {
            return (
              <DataTable.Row key={i}>
                <DataTable.Cell style={[styles.centerCell, {flex: 3}]}>{r.period_id}</DataTable.Cell>
                <DataTable.Cell style={[styles.centerCell, {flex: 2}]}>{r.price}</DataTable.Cell>
                <DataTable.Cell style={styles.centerCell}><ColorNumber color={r.color} number={r.number}/></DataTable.Cell>
                <DataTable.Cell style={styles.centerCell}><ColorBall color={r.color} /></DataTable.Cell>
              </DataTable.Row>
            )
          })
        }
      </DataTable>
      <View style={styles.paginationBar}>
        <TouchableOpacity
          onPress={pagi? () => fetch(pagi.nextlink) : ''}
        >
          <MaterialCommunityIcons 
                            name='chevron-right'
                            color='gray'
                            size= {24}
                        />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={pagi ? () => fetch(pagi.prevlink) : ''}
        >
          <MaterialCommunityIcons 
                            name='chevron-left'
                            color='gray'
                            size= {24}
                        />
        </TouchableOpacity>
      </View>
    </View>
    
  );
};
  
export default ResultTable;
  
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
  },

  paginationBar: {
    flexDirection: 'row-reverse',
    gap:30,
    paddingRight: 20,
    paddingVertical: 30,
  }
});