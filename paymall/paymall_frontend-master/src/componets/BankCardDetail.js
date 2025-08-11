import { View, Text } from 'react-native'
import React from 'react'
import useAxios from '../hooks/useAxios'
import gameAxios from '../apis/game'

const BankCardDetail = ({id}) => {
    const [cards, error, loading, fetchCards] = useAxios({
        axiosInstance: gameAxios,
        method: 'GET',
        url: `/admin/bankcard/${id}`
      })

  return (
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
  )
}

export default BankCardDetail