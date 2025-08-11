import React, { Fragment, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView
} from 'react-native';
import CButton from '../componets/CButton';
import gameAxios from '../apis/game';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useAxios from '../hooks/useAxios';

const BankCardScreen = ({route}) => {
  const [actualName, setActualName] = useState(null)
  const [bankName, setBankName] = useState(null)
  const [accountNum, setAccountNum] = useState(null)
  const [ifsc, setIfsc] = useState(null)
  const [branch, setBranch] = useState(null)

  const [cards, error, loading, fetchCards] = useAxios({
    axiosInstance: gameAxios,
    method: 'GET',
    url: "/bankcard/"
  })

  const submit = () => {
    AsyncStorage.getItem("user_id")
    .then(id => {
      gameAxios.post('/bankcard/', 
        {
          "user": id,
          "actual_name": actualName,
          "bank_name": bankName,
          "account_number": accountNum,
          "ifsc_code": ifsc,
          "branch_name": branch
        })
        .then(res => {
          fetchCards()
        })
    })

    setActualName(null)
    setBankName(null)
    setAccountNum(null)
    setIfsc(null)
    setBranch(null)
  }

  return (
    <ScrollView>
    <View style={{marginHorizontal: 12}}>

    <View>
      <View style={style.inputField}>
        <Text>Actual Name</Text>
        <TextInput
            style={style.inputStyle}
            onChangeText={num => {setActualName(num)}}
            placeholderTextColor="#000"
          />
      </View>
      <View style={style.inputField}>
        <Text>Bank Name</Text>
        <TextInput
            style={style.inputStyle}
            onChangeText={num => {setBankName(num)}}
            placeholderTextColor="#000"
          />
      </View>
      <View style={style.inputField}>
        <Text>Account Number</Text>
        <TextInput
            style={style.inputStyle}
            onChangeText={num => {setAccountNum(num)}}
            placeholderTextColor="#000"
          />
      </View>
      <View style={style.inputField}>
        <Text>IFSC Code</Text>
        <TextInput
            style={style.inputStyle}
            onChangeText={num => {setIfsc(num)}}
            placeholderTextColor="#000"
          />
      </View>
      <View style={style.inputField}>
        <Text>Branch Name</Text>
        <TextInput
            style={style.inputStyle}
            onChangeText={num => {setBranch(num)}}
            placeholderTextColor="#000"
          />
      </View>
    </View> 
    <CButton style={style.rechargeButton} text={"Submit"} onPress={() => submit()}/> 
    <View>
      {cards.length ?
        cards.map((card, i) => {
          return(
            <View key={i} style={{marginVertical: 20}}>
              <Text>Actual Name: {card.actual_name}</Text>
              <Text>Bank Name: {card.bank_name}</Text>
              <Text>Account Number: {card.account_number}</Text>
              <Text>IFSC: {card.ifsc_code}</Text>
              <Text>Branch Name: {card.branch_name}</Text>
            </View>
          )
        })
      : ''}
    </View>
    </View>
    </ScrollView>
  )
}

export default BankCardScreen

const style = StyleSheet.create({
  inputField: {
    marginVertical: 10,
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

  rechargeButton: {
    alignSelf: 'center',
    marginVertical: 20,
  },

})