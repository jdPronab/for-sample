import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
} from 'react-native';
import useAxios from '../hooks/useAxios'
import gameAxios from '../apis/game'
import OrderCard from '../componets/OrderCard'

const OrdersScreen = ({route}) => {
  const [response, error, loading, refetch] = useAxios({
    axiosInstance: gameAxios,
    method: 'GET',
    url: '/orders/',
    requestConfig: {
      timeout: 15000
    }
  })
  const [orders, setOrders] = useState([])

  useEffect(() => {
    console.log(error)
    if (response.data != undefined){
      console.log(response.data)
      setOrders(response.data)
    }
  }, [response])


  return (
    <ScrollView>
      <View>
        {
          orders.map((o, i) => {
            return(
              <OrderCard key={i} order={o}/>
            )
          })
        }
      </View>
    </ScrollView>
  )
}

export default OrdersScreen