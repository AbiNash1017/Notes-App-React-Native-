import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack 
  screenOptions={{
    headerStyle:{
      backgroundColor:'#f8bd29ff',
    },
    headerTintColor:'#fff',
    headerTitleStyle:{
      fontSize:20,
      fontWeight:"bold",
      fontFamily:""
    },
    contentStyle:{
      paddingHorizontal:10,
      paddingTop:10,
      backgroundColor:"#fff"
    },
  }}
  >
    <Stack.Screen name="index" options={{title:'Home'}}/>
    <Stack.Screen name="notes" options={{title:'Notes'}}/>
  </Stack>;
}
