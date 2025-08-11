import React, { Fragment, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  Platform,
} from 'react-native';
import CButton from '../componets/CButton';
import Balance from '../componets/Balance';
import AsyncStorage from '@react-native-async-storage/async-storage';
import gameAxios from '../apis/game';

const RechargeScreen = ({route}) => {
  const list1 = [200, 500, 1000] 
  const list2 = [2000, 5000, 10000]
  const [selectedPrice, setSelectedPrice] = useState(200)
  const [balanceReloader, setBalanceReloader] = useState(0)
  const [showUPI, setShowUPI] = useState(false)
  const [refNum, setRefNum] = useState(null)
  const [nullRefMess, setNullRefMess] = useState(null)


  const submitRecharge = () =>{
    if (refNum == null){
      setNullRefMess("Please enter the UPI Transaction referrence number")
      return
    }
    gameAxios.post('/recharge/',
      {"amount": selectedPrice, "upi_ref": refNum}, {timeout: 15000})
      .then(res => {
        setShowUPI(false)
      })
      .catch(err => {
        
      })
  }

  return (
    <View style={{marginHorizontal: 16, alignItems: 'center'}}>
      
      {showUPI ? 
      <Fragment>
        <Text>UPI</Text>
        <Text>Amount to Pay: 
          <Text style={{fontSize: 20}}> ₹{selectedPrice}</Text>
        </Text>
        <Text>Pay the money scaning the QR code.</Text>
        <Image
          style={{width: 120, height: 120, marginVertical: 10}}
          source={require("../../assets/qr/qr.jpeg")}
        />
        <Text style={{marginVertical: 10}}>Enter the transaction reference numbr bellow</Text>
        <TextInput
          style={style.inputStyle}
          onChangeText={num => {setRefNum(num)}}
          placeholder="Enter here"
          placeholderTextColor="#000"
        />
        {nullRefMess && <Text>{nullRefMess}</Text>}
        <CButton style={style.rechargeButton} text={"Submit"} onPress={() => submitRecharge()}/>
      </Fragment>
      :
      <Fragment>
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
      <View style={{flexDirection: 'row',colGap:5,  marginTop: 5, marginBottom: 10 }}>
      { list2.map(value =>  (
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
      
      <CButton style={style.rechargeButton} text={"Recharge"} onPress={() => setShowUPI(true)}/>
      </Fragment>
      }
    </View>
  )
}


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
    ...Platform.select({
      'android': {
        width: 300,
      }
    }),
    color: '#000',
    paddingLeft: 15,
    paddingRight: 15,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#dadae8',
  },
});

export default RechargeScreen