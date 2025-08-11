import { createStackNavigator } from '@react-navigation/stack';
import AdminScreen from '../screens/AdminScreen';

export default function AdminStack() {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      initialRouteName="AdminScreen"
      screenOptions={{
        headerShown: false,
        headerStyle: { backgroundColor: '#009788' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}>
      <Stack.Screen
        name="AdminScreen"
        component={AdminScreen}
        options={{ title: 'Admin' }}
      />
    </Stack.Navigator>
  );
  }