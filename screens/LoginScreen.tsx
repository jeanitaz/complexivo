import { Button, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { TextInput } from 'react-native-gesture-handler'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase/config'

export default function LoginScreen({navigation}: any) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  function Login(){
    signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    navigation.navigate("Drawer")
    console.log(user);
    
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage)
  });
  }


  return (
    <View>
      <TextInput placeholder='Ingresar correo' onChangeText={setEmail}/>
      <TextInput placeholder='Ingresar contraseña' onChangeText={setPassword}/>
      <Button title='Iniciar Sesión' onPress={Login}/>
      <Button title='ir a registro' onPress={()=> navigation.navigate("Registro")}/>
    </View>
  )
}

const styles = StyleSheet.create({})