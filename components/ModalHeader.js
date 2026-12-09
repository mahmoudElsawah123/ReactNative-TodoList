
import { StyleSheet, Text, View, Pressable } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function ModalHeader({ toggleGoal , setToggleGoal }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>TODO LIST</Text>
        <Text style={styles.subtitle}>
          Stay focused, get things done.
        </Text>
      </View>

      <Pressable style={styles.closeButton} onPress={() => setToggleGoal(!toggleGoal)}>
        <Ionicons name="close" size={24} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: '#9915c2',
    borderBottomWidth: 1,
    borderBottomColor: '#b85bd4',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 13,
    color: '#f0d8f7',
    marginTop: 4,
  },
  closeButton: {
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: '#b34bd1',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
