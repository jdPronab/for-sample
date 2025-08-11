import { createStackNavigator } from '@react-navigation/stack';
import ProfileScreen from "../screens/ProfileScreen";
import SettingsScreen from "../screens/SettingsScreen";
import WithdrawalScreen from "../screens/WithdrawalScreen";
import RechargeScreen from '../screens/RechargeScreen';
import TransactionsScreen from '../screens/TransactionsScreen';
import PromotionScreen from '../screens/PromotionScreen';
import OrdersScreen from '../screens/OrdersScreen';
import BankCardScreen from '../screens/BankCardScreen';
import AccountSecurityScreen from '../screens/AccountSecurityScreen';
import CommissionScreen from '../screens/CommissionScreen';
import InterestScreen from '../screens/InterestScreen';

export default function ProfileStack() {
    const Stack = createStackNavigator();
    return (
      <Stack.Navigator
        initialRouteName="ProfileScreen"
        screenOptions={{
          headerShown: false,
          headerStyle: { backgroundColor: '#009788' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}>
        <Stack.Screen
          name="SettingsScreen"
          component={SettingsScreen}
          options={{ title: 'Setting' }}
        />
        <Stack.Screen
          name="ProfileScreen"
          component={ProfileScreen}
          options={{ title: 'Profile' }}
        />

        <Stack.Screen
          name="WithdrawalScreen"
          component={WithdrawalScreen}
          options={{ 
            title: 'Withdrawal',
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="RechargeScreen"
          component={RechargeScreen}
          options={{ 
            title: 'Recharge',
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="TransactionsScreen"
          component={TransactionsScreen}
          options={{ 
            title: 'Transactions',
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="PromotionScreen"
          component={PromotionScreen}
          options={{ title: 'Promotion', 
          headerShown: true}}
        />
        <Stack.Screen
          name="OrdersScreen"
          component={OrdersScreen}
          options={{ 
            title: 'Orders', 
            headerShown: true
          }}
        />
        <Stack.Screen
          name="BankCardScreen"
          component={BankCardScreen}
          options={{ 
            title: 'Bank Card', 
            headerShown: true
          }}
        />
        <Stack.Screen
          name="AccountSecurityScreen"
          component={AccountSecurityScreen}
          options={{ 
            title: 'Account Security', 
            headerShown: true
          }}
        />
        <Stack.Screen
          name="CommissionScreen"
          component={CommissionScreen}
          options={{ 
            title: 'Commission', 
            headerShown: true
          }}
        />
        <Stack.Screen
          name="InterestScreen"
          component={InterestScreen}
          options={{ 
            title: 'Interest', 
            headerShown: true
          }}
        />
      </Stack.Navigator>
    );
  }