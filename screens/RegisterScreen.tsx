import { Button, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { TextInput } from 'react-native-gesture-handler'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth, db } from '../firebase/config'
import { ref, set } from 'firebase/database'

export default function RegisterScreen({navigation}: any) {

const [email, setEmail] = useState("")
const [nic, setnic] = useState("")
const [edad, setedad] = useState(0)
const [password, setPassword] = useState("")

function registro(){

createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;

    guardarUsuario(user.uid)
     
    navigation.navigate("Login")
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage)
    // ..
  });



  function guardarUsuario(uid:string) {
  set(ref(db, 'usuarios/' + uid), {
    email: email,
    avatar: nic,
    edad: edad
  });
}
}

    return (
        <View>
            <Text>RegisterScreen</Text>
            <TextInput
                placeholder='Ingresa el correo ' onChangeText={setEmail}/>
            <TextInput
                placeholder='Ingresa el nic ' onChangeText={setnic}/>
            <TextInput
                placeholder='Ingresa la edad ' onChangeText={(texto)=>setedad( +texto)}
                keyboardType='numeric'
                />
            <TextInput
                placeholder='Ingresa la contraseña' onChangeText={setPassword}/>

            <Button title='Registrarse' onPress={registro}/>
        </View>
    )
}

const styles = StyleSheet.create({})