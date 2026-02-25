

const imageStrings = (array) => {

  console.log("imageS", array)
  const correctString = [];

  for(i = 0; i < 5; i++){
    correctString.push(array[0].image+"/low.png")
  }

  return correctString;

}

module.exports = {imageStrings};