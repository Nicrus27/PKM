//import addUser from "../fetch/addUser.js";

const {addUser} = require('../fetch/addUser.js')

const link = "https://670eaaad3e71518616556bcd.mockapi.io/usuarios?email="

const addUserLogic = async (email, password) => {

  try {
    let response = await fetch(link+email, {
      method: "GET",
      headers: {'content-type':'application/json'},
    }
  );

    if(!response.ok){
      throw new Error('usuario no existente, procediendo a agregar...')
    }

    data = await response.json();
    console.log("user found: ", data);
    return false;

  } catch (error) {
    console.log(error.message);
    addUser(email, password);
    //usar fetche/addUser
    return true
  }

}


module.exports = {addUserLogic}
