
const urlD = "https://api.tcgdex.net/v2/en/cards/"; //despues podemos mejorarlo
const card = "swsh5-1";

const caller = async () => {

  try {
    let response = await fetch(urlD+card);
    //console.log(response);
    if(!response.ok){
      throw new Error('algo fallo en la peticion de muestra')
    }
    let data = await response.json();
    data = data.image+"/low.png"
    //console.log("fetcher: " + typeof data);
    return data;

  } catch (error) {
    console.log(error.message);
    // deberia devolver una imagen con error en caso de no funcionar
  }
} 

export default caller;