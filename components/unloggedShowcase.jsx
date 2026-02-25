import { useState, useEffect } from "react";
import { Image, StyleSheet, Text, FlatList } from 'react-native';
const {getCard} = require('../scripts/logic/randomCards');
const {imageStrings} = require('../scripts/imageStrings');


const styles = StyleSheet.create({
  card:{
    flex: 1,
    height: 337,
    width: 245
  }
})

export default function UnloggedShowcase () {

  const [muestra, setMuestra] = useState([]);
  
  useEffect( () => {
    
    //console.log(getCard());
    getCard().then((data) => {
      setMuestra(imageStrings(data))
      console.log("res", muestra)
      })
    
  }, [])
  
  
  /*

    <Image 
          style={styles.card}
          source={{
            uri: muestra
          }}
        />

<Image source={{uri: item}} />

  */  
  return ( 
    <>
      <FlatList
        data={muestra}
        renderItem = {({item}) => <Image style={styles.card} source={{uri: item}} /> }
      />
      
    </>
   );
}

