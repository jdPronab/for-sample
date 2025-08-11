import React, {Fragment, useContext, useEffect, useState}from 'react';
import { Platform, StyleSheet, View, Text, SafeAreaView, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import ExpandableList from "../componets/ExpandableList";
import LogoutButton from '../componets/LogoutComponent';
import { userContext } from '../contexts/contexts';
import Balance from "../componets/Balance";
import useAxios from '../hooks/useAxios';
import useAxiosFunction from '../hooks/useAxiosFunction';
import gameAxios from '../apis/game';
import UserDetails from '../componets/UserDetails';
import AsyncStorage from '@react-native-async-storage/async-storage';
import download from 'downloadjs';
import Support from '../componets/Support';

const DATA = [
  {
    title: 'Sign In',
    icon: 'account',
  },
  {
    title: 'Orders',
    icon: 'format-list-bulleted',
  },
  {
    title: 'Promotion',
    icon: 'wallet-giftcard',
  },
  {
    title: 'Red Envelope',
    icon: 'currency-inr',
  },
  {
    title: 'Wallet',
    icon: 'wallet-outline',
  },
  {
    title: 'Bank Card',
    icon: 'credit-card-outline',
  },
  {
    title: 'Address',
    icon: 'office-building-outline',
  },
  {
    title: 'Account Security',
    icon: 'security',
  },
  {
    title: 'App Download',
    icon: 'download',
  },
  {
    title: 'Complaints & Suggestions',
    icon: 'comment-text-outline',
  },
  {
    title: 'About',
    icon: 'comment-alert',
  },
];

const CONTENT = [
  {
    isExpanded: false,
    icon: 'account',
    category_name: 'Sign In',
    callback: 'showSignIn',
    subcategory: null,
  },
  {
    isExpanded: false,
    icon: 'format-list-bulleted',
    category_name: 'Orders',
    callback: 'showOrders',
    subcategory: null,
  },
  {
    isExpanded: false,
    icon: 'wallet-giftcard',
    category_name: 'Promotion',
    subcategory: null,
  },
  {
    isExpanded: false,
    icon: 'wallet-outline',
    category_name: 'Wallet',
    subcategory: [
      {id: 4, val: 'Rechage', gotoScreen: 'RechargeScreen'},
      {id: 5, val: 'Withdrawal', gotoScreen: 'WithdrawalScreen'},
      {id: 5, val: 'Transactions', gotoScreen: 'TransactionsScreen'},
    ],
  },
  {
    isExpanded: false,
    icon: 'credit-card-outline',
    category_name: 'Bank Card',
    subcategory: null,
  },
  {
    isExpanded: false,
    icon: 'security',
    category_name: 'Account Security',
    subcategory: null,
  },
  {
    isExpanded: false,
    icon: 'download',
    category_name: 'App Download',
    subcategory: null,
  },
];





const Item = ({title, icon}) => (
  <View style={style.item}>
    <View style={style.itemContent}>
      <MaterialCommunityIcons 
        name={icon}
        color="#000"
        size= {24} /> 
      <TouchableOpacity style={{flex:1}}>
        <Text style={[style.title]}>{title}</Text>
      </TouchableOpacity>
    </View>
    <MaterialCommunityIcons 
      name='chevron-down'
      color="#000"
      size= {24} /> 
  </View>
);

const ProfileScreen = ({navigation, route}) => {
  const [reloadTriger, setReloadTriger] = useState(0)

  const showSignIn = () => {
    alert("Show sign in")
  }

  const showOrder = () => {
    navigation.navigate('OrdersScreen');
  }

  const takeToPromotion = () => {
    navigation.navigate('PromotionScreen');
  }

  const takeToBankCard = () => {
    navigation.navigate('BankCardScreen');
  }

  const takeToAccountSecurity = () => {
    navigation.navigate('AccountSecurityScreen');
  }

  const downloadApp = () => {
    console.log("Downloading ....");

    gameAxios.get('/apk/', {timeout: 691200000})
        .then(res => {
          console.log(res.data)
          const file = res.data.file
          console.log(file)
          gameAxios.get(`https://asdf.com/media${file}`, {
            responseType: 'blob',
            timeout: 691200000,
          })
          .then(res => {
            console.log(res)
            download(res.data, "app.apk", "application/apk")
          })
          .catch(err => {
            console.log(err)
          })
        })
        .catch(err => {
          console.log(err)
        })

    console.log("Finished downlod call")

  }

  const callbacks = [
    {call_for: 'Sign In', callback: showSignIn},
    {call_for: 'Orders', callback: showOrder},
    {call_for: 'Promotion', callback: takeToPromotion},
    {call_for: 'Bank Card', callback: takeToBankCard},
    {call_for: 'Account Security', callback: takeToAccountSecurity},
    {call_for: 'App Download', callback: downloadApp},
  ];
  
  
  const callback = (call_for) => {
    callbacks.map((call) => {
      if (call.call_for == call_for){
        call.callback();
      }
    })
  }

  const balanceReload = () => {
    setReloadTriger(prev => prev + 1)
  }

  useEffect(() => {balanceReload()}, [])

  return (
    <SafeAreaView style={{ flex: 1 }}>
    <ScrollView>
      <View style={style.container}>
        <View style={style.topBanner}>
          <View style={style.content}>
            <UserDetails />
            <View style={{flexDirection: 'row', gap: 10}}>
              <TouchableOpacity 
                onPress={() => balanceReload()}
              >
                <MaterialCommunityIcons
                  name="refresh"
                  color="#fff"
                  size= {24}
                />
              </TouchableOpacity>
              <MaterialCommunityIcons
                name="bell"
                color="#fff"
                size= {24}
              />
            </View>
          </View>
          <View style={style.balanceContainer}>
            <View style={style.balanceItem}>
              <Balance reload={reloadTriger}/>
              <Text style={style.text}>Balance</Text>
              <TouchableOpacity 
                style={[style.touchButton, style.touchButtonPaddingSmall]} 
                onPress={() => {navigation.navigate('RechargeScreen')}}
              >
                <Text style={style.text}>Recharge</Text>
              </TouchableOpacity>
            </View>
            <View  style={style.balanceItem}>
              <Text style={style.text}>$0</Text>
              <Text style={style.text}>Commission</Text>
              <TouchableOpacity 
                style={[style.touchButton,style.touchButtonPaddingLarge]}
                onPress={() => {navigation.navigate('CommissionScreen')}}
              >
                <Text style={style.text}>See</Text>
              </TouchableOpacity>
            </View>
            <View  style={style.balanceItem}>
              <Text style={style.text}>$0</Text>
              <Text style={style.text}>Interest</Text> 
              <TouchableOpacity 
                style={[style.touchButton, style.touchButtonPaddingLarge]}
                onPress={() => {navigation.navigate('InterestScreen')}}
              >
                <Text style={style.text}>See</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <View style={{flex:3, justifyContent: 'flex-start'}}>
            <Fragment>
            <ExpandableList content={CONTENT} navigation={navigation} callback={callback}/>
            </Fragment>
        </View>
        <View style={style.support}>
          <Support />
        </View>
        <LogoutButton />
      </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default ProfileScreen;


const style = StyleSheet.create({

  container: {
    flex: 1
  },

  container_web: {
    flex: 1,
    width: 300,
    marginHorizontal: 'auto',
  },

  topBanner: {
    backgroundColor: '#44aea4',
    marginTop: 0,
    height: 120,

    flex: 1,
    flexDirection: 'column',
  },

  content: {
    marginHorizontal: 16,
    marginTop: 0,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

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

  avater: {
    
  },

  balanceContainer: {
    marginHorizontal: 16,

    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  balanceItem: {
    ...Platform.select({
      'web':{
        flex: 1,
      }
    }),
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  touchButton: {
    backgroundColor: '#2196f4',
    
    paddingVertical: 5,

    borderRadius: 10,
  },

  touchButtonPaddingSmall: {
    paddingHorizontal: 10,
  },

  touchButtonPaddingLarge: {
    paddingHorizontal: 30,
  },

  item: {
    paddingVertical: 8, 

    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  itemContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },

  title: {
    paddingLeft: 12,
  },

  support: {
    paddingVertical: 30,
    paddingHorizontal: 10,
  }, 

})
