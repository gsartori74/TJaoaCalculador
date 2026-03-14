import { useState } from "react";
import { View, TextInput, Button, Text } from "react-native";

export default function Divisao() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState<string | null>(null);

  const dividir = () => {
    const n1 = Number(num1);
    const n2 = Number(num2);
    if (n2 === 0) {
      setResultado("Erro: divisão por zero");
    } else {
      setResultado(String(n1 / n2));
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <TextInput
        placeholder="Digite o primeiro número"
        keyboardType="numeric"
        value={num1}
        onChangeText={setNum1}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      
      <TextInput
        placeholder="Digite o segundo número"
        keyboardType="numeric"
        value={num2}
        onChangeText={setNum2}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <Button
       title="Dividir"
        onPress={dividir} />
      {resultado !== null && <Text style={{ marginTop: 20 }}>Resultado: {resultado}</Text>}
    </View>
  );
}