const link = "https://670eaaad3e71518616556bcd.mockapi.io/usuarios/";

const deleteUser = async (id) => {

  try {
    let response = await fetch(link+id, {
      method: "DELETE",
    }
  );
    //console.log(response);
    if(!response.ok){
      console.log(response);
      throw new Error('algo fallo en el borrado de usuario')
    }
    //console.log("res " + response)
    let data = await response.json();
    
    console.log("user deleted: ", data);
    return true;

  } catch (error) {
    console.log("error log " + error.message);
    // deberia devolver una imagen con error en caso de no funcionar
  }
} 

//export default deleteUser;

module.exports = {deleteUser};