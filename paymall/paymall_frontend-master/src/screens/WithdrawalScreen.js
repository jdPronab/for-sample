import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import CButton from '../componets/CButton';
import Balance from '../componets/Balance';
import AsyncStorage from '@react-native-async-storage/async-storage';
import gameAxios from '../apis/game';
import useAxios from '../hooks/useAxios';
import useAxiosFunction from '../hooks/useAxiosFunction';

const WithdrawalScreen = ({route}) => {
  const [cards, error, loading, reFetch] = useAxios({
    axiosInstance: gameAxios,
    method: 'GET',
    url: '/bankcard/',
  })

  const [bal, balError, balLoading, balFetch] = useAxiosFunction()


  const list1 = [200, 500, 1000] 
  const [selectedPrice, setSelectedPrice] = useState(200)
  const [balanceReloader, setBalanceReloader] = useState(0)
  const [showMess, setShowMess] = useState(false)
  const [lowBalMess, setLowBalMess] = useState(false)
  const [withdrawn, setWithdrawn] = useState(false)


  useEffect(() => {
    balFetch({
      axiosInstance: gameAxios,
      method: 'GET',
      url: '/balance/'
    })
  }, [])

  const withdraw = () => {
    // check if there is any bank account added
    // no bank accunt then show a message
    // if bank account withdraw the money
    if (cards.length){

      // console.log(bal.balance)

      if (bal.balance > selectedPrice){
        let finalBal = bal.balance - selectedPrice
        gameAxios.put('/balance/', {"balance": finalBal})
        .then(res => {
          gameAxios.post('/withdraw/', {"amount": selectedPrice}, {timeout: 15000})
          .then(res => {
            setWithdrawn(true)})
            setBalanceReloader(prev => prev + 1)
          })
        .catch(err => {
          if (err.response){
            alert(`Something wrong happened with error_code:${err.response.status}\nTry again!`)
          }else{
            alert("Something wrong happened\nTry Again!")
          }
        })
      }else{
        setLowBalMess(true)
      }

  
    }else{
      setShowMess(true)
    }
  }

  return (
    <View style={{marginHorizontal: 16, alignItems: 'center'}}>
      <View style={{marginVertical: 10,flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
        <Text>Balance: </Text>
        <Balance 
          reload={balanceReloader}
          style={{color:'#000'}}
        />
      </View>
      <View style={{flexDirection: 'row',colGap:5, marginBottom: 5, marginTop: 10}}>
        { list1.map(value =>  (
          <TouchableOpacity 
              style={
                [{
                  backgroundColor: 
                    selectedPrice === value ? '#787877' : '#ffe'
                }, style.pbtn]}
                key={value}
                onPress={() => setSelectedPrice(value)}
          >
            <Text style={[{color: '#000'}]}>{value}</Text>
          </TouchableOpacity>
          ))}
          
      </View>
      {lowBalMess && <Text>You don't have enough balance!</Text>}
      {showMess && <Text>You don't have any Bank Account added! Please add a Bank Account.</Text>}
      {
        !withdrawn && <CButton style={style.rechargeButton} text={"Withdraw"} onPress={() => withdraw()}/>
      }
      
    </View>
  )
}

export default WithdrawalScreen

const style = StyleSheet.create({
  pbtn: {
    width: 80,
    height: 40,

    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',

    borderRadius: 10,
  },

  rechargeButton: {
    alignSelf: 'center',
    marginVertical: 20,
  },

  inputStyle: {
    color: '#000',
    paddingLeft: 15,
    paddingRight: 15,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#dadae8',
  },
});