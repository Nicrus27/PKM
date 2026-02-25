const link = "https://670eaaad3e71518616556bcd.mockapi.io/usuarios/";

const modifyUser = async (id, {email, password, alias}) => {

  const payload = { 
    email,
    password,
    alias
  };
  
  if(payload.email === undefined){
    delete payload.email;
  }
  if(payload.password === undefined){
    delete payload.password;
  }
  if(payload.alias === undefined){
    delete payload.alias;
  }
  
  try {
    let response = await fetch(link+id, {
      method: "PUT",
      headers: {'content-type':'application/json'},
      body: JSON.stringify(payload)
    }
    );
    //console.log(response);
    if(!response.ok){
      console.log(response);
      throw new Error('algo fallo en la modificacion de usuario')
    }
    //console.log("res " + response)
    let data = await response.json();
    
    console.log("user modified: ", data);
    return true;

  } catch (error) {
    console.log("error log " + error.message);
    // deberia devolver una imagen con error en caso de no funcionar
  }
    
} 

module.exports = {modifyUser};

//modifyUser(1, {password: "993"});
