/*
Common 88%
Rare 10%
LEGEND 2%


*/

const commonLink = "https://api.tcgdex.net/v2/en/cards?category=Pokemon&image=notnull:&rarity=Common";
const rareLink = "https://api.tcgdex.net/v2/en/cards?category=Pokemon&image=notnull:&rarity=Rare";
const legendLink = "https://api.tcgdex.net/v2/en/cards?category=Pokemon&image=notnull:&rarity=LEGEND";



const randomCardSelector = (lon) => Math.floor(Math.random() * (lon));

const obtenerRareza = () => Math.floor(Math.random() * (100 - 1 + 1)) + 1;

const getCard = async () => {
  
  const paquete = [];
  let cantC = 0;
  let cantR = 0;
  let cantL = 0;

  for (i = 0; i < 5; i++){
    let num = obtenerRareza();
    if (num <= 2){
      cantL += 1;
    } else if (num > 2 && num <= 12) {
      cantR += 1;
    } else {
      cantC += 1;
    }
  }

  console.log(cantC, cantR, cantL);

  //OPTIMIZAR!!!

  if(cantC > 0){
    const response = await fetch(commonLink);
    let data = await response.json();
    for(i = 0; i < cantC; i++){
      paquete.push(data[randomCardSelector(data.length)])
    }
  }

  if(cantR > 0){
    const response = await fetch(rareLink);
    let data = await response.json();
    for(i = 0; i < cantR; i++){
      paquete.push(data[randomCardSelector(data.length)])
    }
  }

  if(cantL > 0){
    const response = await fetch(legendLink);
    let data = await response.json();
    for(i = 0; i < cantL; i++){
      paquete.push(data[randomCardSelector(data.length)])
    }
  }

  //console.log(paquete)

  return paquete;
}

module.exports = {getCard};


