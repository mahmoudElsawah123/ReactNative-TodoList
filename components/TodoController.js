import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";

export default function TodoController({setAddGoal} ) {
  const [goalText, setGoalText] = useState("");

  const handleCancel = () => {
    setGoalText("");
    Keyboard.dismiss();
  };
  const handelAddGoal = () => {
    if (!goalText.trim()) return;

    const newGoal = {
      id: Math.random(),
      text: goalText,
    };

    setAddGoal((prev) => [...prev, newGoal]);
    setGoalText("");
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter Your Goal"
        placeholderTextColor="#cf99ff"
        keyboardType="default"
        style={styles.inputText}
        selectionColor="#fff"
        value={goalText}
        onChangeText={(text) => setGoalText(text)}
        returnKeyType="done"
        autoCapitalize={"words"}
        autoCorrect={false}
        maxLength={30}
        onSubmitEditing={handelAddGoal}
      />

      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.addButton}
          onPress={handelAddGoal}
          activeOpacity={0.8}
        >
          <Text style={styles.addButtonText}>+ Add Goal</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleCancel}
          style={styles.cancelButton}
          activeOpacity={0.8}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },

  inputText: {
    borderWidth: 2,
    borderColor: "#d09ae1",
    borderRadius: 10,
    padding: 14,
    color: "#fff",
    fontSize: 15,
    backgroundColor: "#8510aa",
  },

  buttonsContainer: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },

  addButton: {
    flex: 1,
    backgroundColor: "#fff",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },

  addButtonText: {
    color: "#9915c2",
    fontSize: 15,
    fontWeight: "bold",
  },

  cancelButton: {
    flex: 1,
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: "#e2c0ed",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  cancelButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
});
