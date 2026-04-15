import { Button, FlatList, Image, Modal, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

export default function Tarjeta({datos}: any) {

    const [ocultar, setocultar] = useState(false)
    const [positivo, setPositivo] = useState(false)
  return (
    <TouchableOpacity style={styles.container}
    onPress={()=> setocultar(true)}>
      <Text>Pelicula: {datos.titulo}</Text>
      <Image source={{uri: datos.imagen}} style={styles.img}/>
    <Modal visible={ocultar}>
        <Text>Pelicula: {datos.titulo}</Text>
        <Image source={{uri: datos.imagen}} style={styles.img}/>
        <Text>Comentarios {"\n\n\n\n"}</Text>
        <View style={{flexDirection:"row"}}>
        <Text>Positiva</Text>
        <Switch value={positivo} onValueChange={setPositivo}/>
        <Text>Negativa</Text>
        </View>

        {positivo == true ? <Text>Comentario Positivo</Text> :<FlatList data={datos.opiniones.opiniones_negativas.detalles} renderItem={({item})=> <Text>{item.opinion}</Text>}/>}
        <Button  title='Cerrar' onPress={()=> setocultar(false)}/>
    </Modal>
    
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor:"#9ae940ff",
        margin:5
    },
    img:{
        width: 200,
        height: 200,
        borderRadius: 10,
        resizeMode:"contain"
    }
})