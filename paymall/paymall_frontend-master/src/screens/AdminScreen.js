import React, { Fragment, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  
} from 'react-native';
import useAxios from '../hooks/useAxios';
import gameAxios from '../apis/game';
import BankCardDetail from '../componets/BankCardDetail';
import DateTime from '../componets/DateTime';
import DataCard from '../componets/DataCard';
import WithdrawCard from '../componets/WithdrawCard';
import CountdownTimer from '../componets/CountdownTimer';
import ColorSelector from '../componets/ColorSelector';

const AdminScreen = ({route}) => {
  const panel = ['Manual Select', 'Recharge', 'Withdraw']
  const [selectedPanel, setSelectedPanel] = useState(null)
  const [disabled, setDisabled] = useState(false)
  const [manualGame, mError, mLoading, mFetch] = useAxios({
    axiosInstance: gameAxios,
    method: "GET",
    url: '/manualresult/',
  })

  const [recharges, rError, rLoading, rFetch] = useAxios({
    axiosInstance: gameAxios,
    method: "GET",
    url: '/admin/recharge/',
  })
  const [withdraws, wError, wLoading, wFetch] = useAxios({
    axiosInstance: gameAxios,
    method: "GET",
    url: '/admin/withdraw/',
  })
  const [game, gameError, gameLoading, gameRefetch] = useAxios({
    axiosInstance: gameAxios,
    method: 'GET',
    url: '/gameid/',
    requestConfig: {
        headers: {
            'Content-Type': 'application/json',
        }
    }
  })

  const disableCallback = () =>{
    setDisabled(true);
  }

  const enableCallback = () =>{
    setDisabled(false);
  }

  const reloadTimer = () => {
      gameRefetch()
      mFetch()
  }

  // admin/recharge/<int:pk>/
  const acceptRecharge = (id) => {
    gameAxios.put(`/admin/recharge/${id}/`, {"accepted":true})
    .then(res => {
      console.log(res)
      rFetch()
    })
  }

  const rejectRecharge = (id) => {
    gameAxios.put(`/admin/recharge/${id}/`, {"rejected":true})
    .then(res => {
      console.log(res)
      rFetch()
    })
  }

  const acceptWithdraw = (id) => {
    gameAxios.put(`/admin/withdraw/${id}/`, {"accepted":true})
    .then(res => {
      wFetch()
    })
  }

  const rejectWithdraw = (id) => {
    gameAxios.put(`/admin/withdraw/${id}/`, {"rejected":true})
    .then(res => {
      wFetch()
    })
  }

  const changePanel = (value) => {
    setSelectedPanel(value)
    rFetch()
    wFetch()
  }

  return (
    <ScrollView>

    <View style={{marginHorizontal: 12}}>
      <Fragment>
        <Text style={{textAlign: 'center', marginVertical: 14}}>Admin Panel</Text>
      </Fragment>
      <View style={{flexDirection: 'row'}}>
        { panel.map(value =>  (
            <TouchableOpacity 
                style={
                  [{
                    backgroundColor: 
                    selectedPanel === value ? '#787877' : '#ffe'
                  }, styles.pbtn]}
                  key={value}
                  onPress={() => changePanel(value)}
            >
              <Text style={[{color: '#000'}]}>{value}</Text>
            </TouchableOpacity>
            ))}
      </View>
      <View>
        {selectedPanel == 'Recharge' ?
            <View style={{marginVertical:10}}>{
            recharges.map((r, i) => {
              return (
                <DataCard key={i} r={r} acceptRecharge={acceptRecharge} rejectRecharge={rejectRecharge}/>
              )
            })}</View>
            :
            selectedPanel == 'Withdraw' ?
            <View style={{marginVertical:10}}>{
              withdraws.map((r, i) => {
                return (
                  <WithdrawCard key={i} r={r} acceptRecharge={acceptWithdraw} rejectRecharge={rejectWithdraw}/>
                )
              })}</View>
            : selectedPanel == 'Manual Select' ?

              <View>
                <View style={styles.countDown}>
                  <Text>{game.gameid}</Text>
                  <CountdownTimer targetDate={game.game_end_at} disabledCallback={disableCallback} enabledCallback={enableCallback} reloadTimerCallback={reloadTimer}/>
                </View> 
                <ColorSelector game={manualGame} disabled={disabled}/>
              </View>
            : 
            ''
        }
      </View>
    </View>
  
    </ScrollView>
  )
}

export default AdminScreen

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
  },

  actionBtn: {
    padding: 10,
    borderRadius: 0,
    color: 'white',
  },
  acceptBtn: {
    backgroundColor: 'green',
    color: 'white',
  },
  rejectBtn: {
    backgroundColor: 'red',
    color: 'white',
  },
  countDown: {
    // flex: 1,
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    // height: 200,
    paddingVertical: 10,
},
})