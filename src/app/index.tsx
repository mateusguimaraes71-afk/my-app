import { StyleSheet, Text, View, Image} from "react-native"

export default function Index() {
return (
<View style={styles.container}>
    <Image
      source={require("@/app/assets/img1.jpg")}
      style={styles.illustration}
    />

    <Text>Entrar</Text>
    <Text>Acesse sua conta com e-mail e senha.</Text>
</View>
)
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDFDFD",
    padding: 32,
},
  illustration: {
    width: "100%",
    height: 330,
    resizeMode: "contain",
    marginTop: 62,
},
  text: {
    
  }
})
