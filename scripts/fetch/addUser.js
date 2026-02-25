const link = "https://670eaaad3e71518616556bcd.mockapi.io/usuarios"

const addUser = async (email, password) => {

  const user = {
    alias: email.split("@")[0],
    email,
    password,
    cards: []
  };

  try {
    let response = await fetch(link, {
      method: "POST",
      headers: {'content-type':'application/json'},
      body: JSON.stringify(user)
    }
  );
    //console.log(response);
    if(!response.ok){
      console.log(response);
      throw new Error('algo fallo en el agregado de usuario')
    }
    //console.log("res " + response)
    //let data = await response.json();
    
    //console.log("user addded: ", data);
    return true;

  } catch (error) {
    console.log("error log " + error.message);
    // deberia devolver una imagen con error en caso de no funcionar
  }
} 

//export default addUser;

module.exports = {addUser}


//addUser("bond", "agente@secreto.com", "007");