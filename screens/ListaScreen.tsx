import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { FlatList } from 'react-native-gesture-handler';
import Tarjeta from '../components/Tarjeta';

export default function ListaScreen() {

    const [Peliculas, setPeliculas] = useState([])

    const API_PELICULAS = "https://jritsqmet.github.io/web-api/peliculas3.json"

    async function LeerPeliculas() {
        const resp = await fetch(API_PELICULAS);
        const json = await resp.json();
        setPeliculas(json.peliculas);
    }


    useEffect(() => {
        LeerPeliculas();
        //console.log(Peliculas);
    }, [])

    return (
        <View>
            <Text>ListaScreen</Text>
            <FlatList
               data={Peliculas}
               renderItem={({item} : any)=> 
                <Tarjeta datos={item}/>
            }
            />
        </View>
    )
}

const styles = StyleSheet.create({}) 