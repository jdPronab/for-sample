import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import useAxios from '../hooks/useAxios'
import gameAxios from '../apis/game'

const UserDetails = () => {
  const [user, error, loading, reFetch] = useAxios({
    axiosInstance: gameAxios,
    method: 'GET',
    url: '/user/',
  })

  return (
    <View style={style.userDetail}>
      <Text style={style.text}>{user.phone_number ? user.phone_number.charAt(0) : ''}</Text>
      <View style={style.userContent}>
        <Text style={style.text}>User: {user.phone_number} </Text>
        <Text style={style.text}>ID: {user.id}</Text>
      </View>
    </View>
  )
}

export default UserDetails

const style = StyleSheet.create({
  userContent: {
    paddingLeft: 16,
    color: '#fff'
  },

  userDetail: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'row',
  },

  text: {
    color: '#fff',
  },
})
