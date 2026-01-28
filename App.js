import { StyleSheet, Text, View, TextInput, Platform, KeyboardAvoidingView, FlatList } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { useState } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS == "ios" ? "padding" : "height"}>
          <View style={styles.contentContainer}>
            <Text style={styles.title}>To-Do</Text>
            <FlatList
              data={tasks}
              keyExtractor={(item, index) => index}
              renderItem={({ item }) =>
                <Text style={styles.task}>- {item}</Text>
              }
            />
          </View>

          <TextInput
            style={styles.input}
            placeholder='Enter a task'
            value={task}
            onChangeText={setTask}
            onEndEditing={() => {
              setTasks(prev => [...prev, task]);
              setTask("");
            }}
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "space-between"
  },
  contentContainer: {
    maxHeight: "85%"
  },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    alignSelf: "center"
  },
  tasksContainer: {
    alignSelf: 'flex-start',
    paddingHorizontal: 15,
    flex: 1
  },
  task: {
    alignSelf: "flex-start",
    fontSize: 40
  },
  input: {
    borderWidth: 1,
    minWidth: "70%",
    fontSize: 18
  }
})
