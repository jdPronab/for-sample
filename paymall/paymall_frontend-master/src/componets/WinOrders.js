import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import useAxios from '../hooks/useAxios'
import gameAxios from '../apis/game'
import OrderCard from './OrderCard'


const WinOrders = ({reload, resultReload}) => {
    const [response, error, loading, refetch] = useAxios({
        axiosInstance: gameAxios,
        method: 'GET',
        url: '/pageorders/',
        requestConfig: {
            timeout: 15000
        }
      })
    const [orders, setOrders] = useState([])
    
    useEffect(() => {
        if (response.data != undefined){
            console.log(response.data)
            setOrders(response.data)
        }
    }, [response])

    useEffect(() => {
        refetch()
    }, [reload, resultReload])

    return (
        <View>
            {
                orders.map((o, i) => {
                    return(
                        <OrderCard key={i} order={o}/>
                    )
                })
            }
            
        </View>
    )
}

export default WinOrders