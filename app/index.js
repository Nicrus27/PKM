import { Link } from 'expo-router';
import { Text, View, StyleSheet } from 'react-native';

import Login from '../components/login';
import UnloggedShowcase from '../components/unloggedShowcase';

//index deberia ser una zona de presentacion y login

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#25292e',
		alignItems: 'center',
		justifyContent: 'center',
	},
  text: {
    color: '#7d572f',
  },
	button: {
    fontSize: 20,
    textDecorationLine: 'underline',
    color: '#1847a6',
  },
})

export default function Index () {
	return ( 
		<View>
			<Login />
			<Link href="/logged/">a main</Link>
			<UnloggedShowcase />
		</View>
	);
}



