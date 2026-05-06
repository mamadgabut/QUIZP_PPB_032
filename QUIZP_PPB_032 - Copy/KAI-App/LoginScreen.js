// import React, { useState } from "react";
// import { View, Text, TextInput, Button } from "react-native";

// export default function LoginScreen({ navigation }) {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = () => {
//     if (username === "astratech" && password === "password123") {
//       navigation.replace("Home");
//     } else {
//       alert("Invalid username or password.");
//     }
//   };

//   return (
//     <View style={{ padding: 20 }}>
//       <Text style={{ fontSize: 20, marginBottom: 10 }}>Login</Text>
//       <TextInput
//         placeholder="Username"
//         value={username}
//         onChangeText={setUsername}
//         style={{
//           borderWidth: 1,
//           borderColor: "gray",
//           marginBottom: 10,
//           padding: 8,
//         }}
//       />
//       <TextInput
//         placeholder="Password"
//         value={password}
//         onChangeText={setPassword}
//         secureTextEntry
//         style={{
//           borderWidth: 1,
//           borderColor: "gray",
//           marginBottom: 20,
//           padding: 8,
//         }}
//       />
//       <Button title="Login" onPress={handleLogin} />
//     </View>
//   );
// }
