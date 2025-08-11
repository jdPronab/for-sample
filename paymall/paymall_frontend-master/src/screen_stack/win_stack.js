import { createStackNavigator } from '@react-navigation/stack';
import WinScreen from '../screens/WinScreen';
import TrendScreen from '../screens/TrendScreen';
import RechargeScreen from '../screens/RechargeScreen';

export default function WinStack(){
    const Stack = createStackNavigator();
    return (
      <Stack.Navigator
        initialRouteName="WinScreen"
        screenOptions={{
          headerShown: false,
          headerStyle: { backgroundColor: '#009788' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}>
        <Stack.Screen
          name="WinScreen"
          component={WinScreen}
          options={{ title: 'Win Page' }}
        />
        <Stack.Screen
          name="TrendScreen"
          component={TrendScreen}
          options={{ 
            title: 'Trend',
            headerShown: true,
          }}
        />
      </Stack.Navigator>
    );
  }