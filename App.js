import React, { useState } from 'react';
import {Button, Modal, Pressable, StatusBar, StyleSheet, Text, View} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import ModalContent from './components';

export default function App() {
    const [toggleGoal , setToggleGoal] = useState(false)
    
    return (
       <>
       <StatusBar barStyle='light-content'/>
       <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
            <View style={styles.ModalContainer}>
                    <Pressable style={styles.btnModal} onPress={()=> setToggleGoal(!toggleGoal)}>
                        <Text style={{color : '#fff'}}>Add New Goal</Text>
                    </Pressable>
                <Modal visible={toggleGoal} style={{backgroundColor : '#9915c2'}}  animationType='slide'>
                  <ModalContent toggleGoal={toggleGoal} setToggleGoal={setToggleGoal}/>
                </Modal>
            </View>
        </SafeAreaView>
       </SafeAreaProvider>
       </>
    );
}
const styles = StyleSheet.create({
    container : {
        marginTop : StatusBar.currentHeight,
        flex : 1,
        paddingHorizontal : 12
    },
    ModalContainer : {
      flexDirection : 'row',
      justifyContent : 'center',
      marginTop : 20
    },
    btnModal : {
        borderWidth : 1,
        borderColor : '#ddd',
        padding : 10,
        borderRadius :  6,
        backgroundColor : '#9915c2'
    }
})