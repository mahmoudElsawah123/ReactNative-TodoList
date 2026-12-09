import {StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ModalHeader from './ModalHeader';
import TodoController from './TodoController';
import { useState } from 'react';
import TodoContent from './TOdoContent';

export default function ModalContent({toggleGoal , setToggleGoal}) {
      const [addGoal, setAddGoal] = useState([]);
    
  return (
    <SafeAreaView style={styles.container}>
      <View style={{flex : 1 , gap : 30}}>
         <ModalHeader toggleGoal={toggleGoal} setToggleGoal={setToggleGoal}/>
         <TodoController setAddGoal={setAddGoal}/>
         <TodoContent addGoal={addGoal} setAddGoal={setAddGoal}/>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
        flex : 1,
        paddingHorizontal : 12
  },
});