
import { Alert, FlatList, StyleSheet, Text, View, Pressable } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function TodoContent({ addGoal, setAddGoal }) {

  const handleDelete = (id) => {
    Alert.alert(
      'Delete Goal',
      'Are you sure you want to delete this goal?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setAddGoal((prev) => prev.filter((goal) => goal.id !== id));
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={addGoal}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => {
          return (
            <View style={styles.goalItem}>
              <View style={styles.goalNumber}>
                <Text style={styles.numberText}>{index + 1}</Text>
              </View>

              <Text style={styles.goalText}>
                {item.text}
              </Text>

              <Pressable
                style={styles.deleteButton}
                onPress={() => handleDelete(item.id)}
                hitSlop={8}
              >
                <Ionicons name="trash-outline" size={21} color="#ff6b81" />
              </Pressable>
            </View>
          );
        }}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={styles.emptyTitle}>No Goals Yet!</Text>
            <Text style={styles.emptySubtitle}>
              Start adding your goals and stay productive.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    marginTop: 20,
  },

  listContent: {
    paddingBottom: 20,
    flexGrow: 1,
  },

  goalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#8510aa',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#b85bd4',
  },

  goalNumber: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  numberText: {
    color: '#9915c2',
    fontSize: 15,
    fontWeight: 'bold',
  },

  goalText: {
    flex: 1,
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },

  deleteButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#6d1288',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },

  emptyContainer: {
    // flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    // paddingHorizontal: 20,
    paddingVertical: 40,
  },

  emptyIcon: {
    fontSize: 40,
    marginBottom: 12,
  },

  emptyTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  emptySubtitle: {
    color: '#e2c0ed',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
  },
});
