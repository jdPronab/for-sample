import 'react-native-gesture-handler';
import React, { useState, createContext, useEffect } from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import axios from 'axios';

import HomeStack from './src/screen_stack/home_stack';
import ProfileStack from './src/screen_stack/profile_stack';
import WinStack from './src/screen_stack/win_stack';
import SearchStack from './src/screen_stack/search_stack';
import AdminStack from './src/screen_stack/admin_stack';

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';

import { signInContext, userContext } from './src/contexts/contexts';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Stack = createStackNavigator();

const Tab = createBottomTabNavigator();


const linking = {
  config: {
    screens: {
      Home: {
        path: '',
        screens: {
          HomeScreen: '',
        }
      },
      Search: {
        screens: {
          SearchScreen: 'search',
        }
      },
      Win: {
        path: 'winning',
        screens: {
          WinScreen: 'win',
          TrendScreen: 'trend'
        }
      },
      Profile: {
        path: 'profile',
        screens: {
          ProfileScreen: 'profile/:id?',
          RechargeScreen: 'recharge',
          TransactionsScreen: 'transactions',
          PromotionScreen: 'promotion',
          OrdersScreen: 'order',
          BankCardScreen: 'bankcard',
          AccountSecurityScreen: 'account-security',
          CommissionScreen: 'commission',
          InterestScreen: 'interest',
        }
      },
      Login: 'login',
      Register: 'register'
    }
  }
}

export default function App() {

    const [signed, setSigned] = useState(true);
    const [user, setUser] = useState(null)
    const [superUser, setSuperUser] = useState(false)

    useEffect(() => {
      axios.defaults.baseURL =  'https://asdf.com/api';
      // axios.defaults.baseURL =  'http://localhost:8000/api';
      axios.defaults.timeout = 6000;
      axios.defaults.xsrfHeaderName = "X-CSRFTOKEN";
      axios.defaults.xsrfCookieName = "csrftoken";
    }, [])

    useEffect(() => {
      AsyncStorage.getItem('token').then(token => {
      if (token){
        axios
          .get('/user/', 
          {headers: {
            Authorization: token ? `Token ${token}` : '',
          }})
          .then(response => {
            const user = response.data;
            setUser(user);
            setSigned(true);
            setSuperUser(user.is_staff)

            axios.defaults.headers.common['Authorization'] = `Token ${token}`;
          })
          .catch(error => {});
      }else{
        setUser(null)
        setSigned(false);
      }})
    }, [])

    return (
      <signInContext.Provider value={{signed, setSigned}}>
        <userContext.Provider value={{user, superUser, setSuperUser, setUser}}>
        <NavigationContainer linking={linking}>
          {signed ? (
          <Tab.Navigator
            initialRouteName="Home"
            screenOptions={{ 
              headerShown: false,
              activeTintColor: '#42f44b',
            }}>
            <Tab.Screen
              name="Home"
              component={HomeStack}
              options={{
                tabBarLabel: 'Home',
                tabBarIcon: ({ color, size }) => (
                  <MaterialCommunityIcons name="home" color={color} size={size} />
                ),
              }}
            />
    
            <Tab.Screen
              name="Search"
              component={SearchStack}
              options={{
                tabBarLabel: 'Search',
                tabBarIcon: ({ color, size }) => (
                  <MaterialCommunityIcons
                    name="magnify"
                    color={color}
                    size={size}
                  />
                ),
              }}
            />
    
            <Tab.Screen
              name="Win"
              component={WinStack}
              options={{
                tabBarLabel: 'Win',
                tabBarIcon: ({ color, size }) => (
                  <MaterialCommunityIcons
                    name="trophy"
                    color={color}
                    size={size}
                  />
                ),
              }}
            />
    
            <Tab.Screen
              name="Profile"
              component={ProfileStack}
              options={{
                tabBarLabel: 'Profile',
                tabBarIcon: ({ color, size }) => (
                  <MaterialCommunityIcons
                    name="account"
                    color={color}
                    size={size}
                  />
                ),
              }}
            />

            {signed && superUser &&
              <Tab.Screen
                name="Admin"
                component={AdminStack}
                options={{
                  tabBarLabel: 'Admin',
                  tabBarIcon: ({ color, size }) => (
                    <MaterialCommunityIcons
                      name="powershell"
                      color={color}
                      size={size}
                    />
                  ),
                }}
              />
            }
          </Tab.Navigator> 
           ) :  (
            <Stack.Navigator
              initialRouteName="Login"
              screenOptions={{
                headerShown: false,
                headerStyle: { backgroundColor: '#009788' },
                headerTintColor: '#fff',
                headerTitleStyle: { fontWeight: 'bold' },
              }}>
              <Stack.Screen
                name="Login"
                component={LoginScreen}
                options={{ title: 'Login' }}
              />
              <Stack.Screen
                name="Register"
                component={RegisterScreen}
                options={{ 
                  title: 'Register'
                }}
              />
            </Stack.Navigator>
           )
          }
        </NavigationContainer>
        </userContext.Provider>
      </signInContext.Provider>
    );
}
