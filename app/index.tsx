import { useRouter } from "expo-router";
import { Button, StyleSheet, View } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
    <View style={styles.button}>
      <Button title="Somar" onPress={() => router.push("/soma.tsx/soma")} />
      <Button title="Subtrair" onPress={() => router.push("/subtracao.tsx/subtracao")} />
      <Button title="Multiplicar" onPress={() => router.push("/multiplicacao.tsx/multiplicacao")} />
      <Button title="Dividir" onPress={() => router.push("/divisao.tsx/divisao")} />
    </View>
    </View>
  );
}

    const styles = StyleSheet.create({
      container: {
    height: 550,
    backgroundColor: "white",
    width:"30%",
    alignSelf:"center",
    borderWidth: 1,
    padding: 25,
    borderRadius: 12,
    elevation: 5,
    alignItems: "center",
  },
  button:
  {
    flex: 1, 
    justifyContent: "center",
    gap: 10,
    width: "50%", 
    alignSelf: "center",

  }
    });

