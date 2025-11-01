import { Text, View, StyleSheet, Image, TouchableOpacity } from "react-native";
import PostItImage from "@/assets/images/10806807.png";
import { useRouter } from "expo-router";

export default function HomeScreen() {

  const router = useRouter();

  return (
    <View style={Styles.container}>
      <Image source={PostItImage} style={Styles.image} />
      <Text style={Styles.title}>Welcome to Notes App</Text>
      <Text style={Styles.subtitle}>organize your notes here</Text>

      <TouchableOpacity
        style={Styles.button}
        onPress={() => router.push('/notes')}
      >
        <Text Style={Styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: "center",
    padding: 20,
    backgroundColor: '#f8f9fa'
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 20,
    borderRadius: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#FBE8A6',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: 'semibold',
  },
});
