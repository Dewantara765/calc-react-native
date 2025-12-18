import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function HomeScreen() {
  const [text, setText] = useState<string>("");
  const [calculation, setCalculation] = useState<boolean>(false);

  const inputAngka = (value: string) => {
    if(calculation) {
      setText(value);
      setCalculation(false);
    } else {
      setText(text + value);
    }
    
  }

  const clear = () => {
    setText("");
    setCalculation(false);
  }

  const clearEntry = () => {
    if(text && text.length > 0) {
      setText(text.slice(0, -1));
      if(text.length === 0) {
        clear();
      }
    } else {
      clear();
    }
  }

  const inputOperator = (operator: string) => {
    if (/[+*/-]$/.test(text)) {
      setText(text.slice(0, -1) + operator);
    } else {
      setText(text + operator);
    }
    setCalculation(false);
  }

  const calculate = () => {
    try {
      let operationResult = eval(text.replace(/(^|[^0-9])0+(\d+)/g, '$1$2'))
      if(operationResult === Infinity || operationResult === -Infinity) {
        throw new Error("Error tidak bisa dibagi nol");
      }
      setText(Number.isFinite(operationResult) ? String(operationResult) : "Error");
      setCalculation(true);
      
    } catch (error : any) {
      if(error.message === "Error tidak bisa dibagi nol") {
        setText("Error tidak bisa dibagi nol");
        
      } else {
        setText("Error");
      }
      
    }
  }
  return (
    <SafeAreaView style={ styles.container }>
      <TextInput
        style={styles.input}
        value={text}
        keyboardType="numeric"></TextInput>
      <View style={styles.numberContainer}>
        <TouchableOpacity style={styles.button} onPress={() => inputAngka("1")}>
            <Text style={styles.text}>1</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => inputAngka("2")}>
            <Text style={styles.text}>2</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => inputAngka("3")}>
            <Text style={styles.text}>3</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => inputAngka("4")}>
            <Text style={styles.text}>4</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => inputAngka("5")}>
            <Text style={styles.text}>5</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => inputAngka("6")}>
            <Text style={styles.text}>6</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => inputAngka("7")}>
            <Text style={styles.text}>7</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => inputAngka("8")}>
            <Text style={styles.text}>8</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => inputAngka("9")}>
            <Text style={styles.text}>9</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => inputAngka("0")}>
            <Text style={styles.text}>0</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => inputAngka(".")}>
            <Text style={styles.text}>.</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => inputOperator("+")}>
            <Text style={styles.text}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => inputOperator("-")}>
            <Text style={styles.text}>-</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => inputOperator("*")}>
            <Text style={styles.text}>*</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => inputOperator("/")}>
            <Text style={styles.text}>/</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => clear()}>
            <Text style={styles.text}>C</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => clearEntry()}>
            <Text style={styles.text}>CE</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => calculate()}>
            <Text style={styles.text}>=</Text>
        </TouchableOpacity>
      </View>
        
          
         
      
      
   </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 30,
  },
  container: {
    flex: 1,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    backgroundColor: "#fff",
    padding: 20
  },
  numberContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,  
  },
  input: {
    width: 320,
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    fontSize: 20,
  },
  boldText: {
    fontWeight: "bold",
    marginBottom: 10
  },
  button: {
    marginTop: 10,
    backgroundColor: "#007BFF",
    padding: 10,
    borderRadius: 5,
    width: 100
  },
 

})