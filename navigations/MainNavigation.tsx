import { createDrawerNavigator } from '@react-navigation/drawer';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import GuardarScreen from '../screens/GuardarScreen';
import NotasScreen from '../screens/NotasScreen';
import ListaScreen from '../screens/ListaScreen';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

const Stack  = createStackNavigator();
const Drawer = createDrawerNavigator();

function MyStack () {
  return (
    <Stack.Navigator initialRouteName="Drawer">
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Registro" component={RegisterScreen} />
      <Stack.Screen name="Drawer" component={MyDrawer} />
    </Stack.Navigator>
  );
}


function MyDrawer() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Guardar" component={GuardarScreen} />
      <Drawer.Screen name="Peliculas" component={ListaScreen} />
      <Drawer.Screen name="Notas" component={NotasScreen} />
    </Drawer.Navigator>
  );
}

export function Navegador(){
    return(
        <NavigationContainer>
            <MyStack/>
        </NavigationContainer>
    )
}