import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  const [input, setInput] = useState("");

  const handlePress = (value) => {
    setInput(input + value);
  };

const calculate = () => {
  try {
    // safer evaluation (still simple for assignment level)
    const result = Function("return " + input)();
    setInput(result.toString());
  } catch {
    setInput("Error");
  }
};

  const clear = () => {
    setInput("");
  };

  const backspace = () => {
  setInput(input.slice(0, -1));
};

  return (
    <View style={styles.container}>
      <Text style={styles.display}>{input || "0"}</Text>

      <View style={styles.row}>
        <Button title="7" onPress={() => handlePress("7")} />
        <Button title="8" onPress={() => handlePress("8")} />
        <Button title="9" onPress={() => handlePress("9")} />
        <Button title="/" onPress={() => handlePress("/")} />
      </View>

      <View style={styles.row}>
        <Button title="4" onPress={() => handlePress("4")} />
        <Button title="5" onPress={() => handlePress("5")} />
        <Button title="6" onPress={() => handlePress("6")} />
        <Button title="*" onPress={() => handlePress("*")} />
      </View>

      <View style={styles.row}>
        <Button title="1" onPress={() => handlePress("1")} />
        <Button title="2" onPress={() => handlePress("2")} />
        <Button title="3" onPress={() => handlePress("3")} />
        <Button title="-" onPress={() => handlePress("-")} />
      </View>

      <View style={styles.row}>
  <Button title="0" onPress={() => handlePress("0")} />
  <Button title="." onPress={() => handlePress(".")} />
  <Button title="⌫" onPress={backspace} />
  <Button title="+" onPress={() => handlePress("+")} />
</View>

<View style={styles.row}>
  <Button title="(" onPress={() => handlePress("(")} />
  <Button title=")" onPress={() => handlePress(")")} />
  <Button title="C" onPress={clear} />
  <Button title="=" onPress={calculate} />
</View>
    </View>
  );
}

function Button({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#222",
    padding: 20,
  },
  display: {
  fontSize: 60,
  color: "white",
  textAlign: "right",
  marginBottom: 25,
  paddingRight: 10,
},
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  button: {
  backgroundColor: "#333",
  width: 75,
  height: 55,
  borderRadius: 50,
  justifyContent: "center",
  alignItems: "center",
  margin: 4,
},
  buttonText: {
    color: "white",
    fontSize: 28,
  },
});