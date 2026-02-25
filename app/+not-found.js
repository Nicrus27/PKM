import { View, StyleSheet} from 'react-native';
import { Link, Stack } from 'expo-router';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },

  button: {
    fontSize: 20,
    textDecorationLine: 'underline',
    color: '#fff',
  },
});


export default function NotFoundScreen () {
  return ( 
    <>
      <Stack.Screen options={{title: 'la pagina no..nosé, no está?'}} />
      <View style={styles.container}>
        <Link href="/" style={styles.button}>
          Volvé a la página principal porfavor, nO TOQUÉS MÁS NADA :I
        </Link>
      </View>
    </>
   );
}


