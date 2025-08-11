import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from "../screens/HomeScreen";

export default function HomeStack() {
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
        name="HomeScreen"
        component={HomeScreen}
        options={{ title: 'Home Page' }}
      />
      {/* <Stack.Screen
        name="DetailsScreen"
        component={DetailsScreen}
        options={{ title: 'Details Page' }}
      /> */}
    </Stack.Navigator>
  );
  }