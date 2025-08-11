import { createStackNavigator } from '@react-navigation/stack';
import SearchScreen from "../screens/SearchScreen"
import HomeScreen from '../screens/HomeScreen';

export default function SearchStack() {
    const Stack = createStackNavigator();
    return (
      <Stack.Navigator
        initialRouteName="HomeScreen"
        screenOptions={{
          headerShown: false,
          headerStyle: { backgroundColor: '#009788' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}>
        <Stack.Screen
          name="SearchScreen"
          component={SearchScreen}
          options={{ title: 'Search Page' }}
        />
        <Stack.Screen
          name="HomeScreen"
          component={HomeScreen}
          options={{ title: 'Home' }}
        />
      </Stack.Navigator>
    );
  }