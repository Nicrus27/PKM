import { Text, View, StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#6f5656',
  },
});

export default function Main () {
	return ( 
		<View style={styles.container}>
			<Text style={styles.text}>este es el main </Text>
		</View> 
	);
}
