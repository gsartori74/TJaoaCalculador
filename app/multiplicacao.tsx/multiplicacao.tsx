import { useState } from "react";
import { View, TextInput, Button, Text } from "react-native";

export default function Multiplicacao() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState<number | null>(null);

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <TextInput
        placeholder="Digite o primeiro número"
        keyboardType="numeric"
        value={num1}
        onChangeText={setNum1}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} />

      <TextInput
        placeholder="Digite o segundo número"
        keyboardType="numeric"
        value={num2}
        onChangeText={setNum2}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }} />

      <Button
       title="Multiplicar"
        onPress={() => setResultado(Number(num1) * Number(num2))} />
        
      {resultado !== null && <Text style={{ marginTop: 20 }}>Resultado: {resultado}</Text>}
    </View>
  );
}