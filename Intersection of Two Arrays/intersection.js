const a = [10,15,20,25,30,35]
const b = [20,25,30,40,45,10]

function intersection(){
    let section = a.filter(x => b.includes(x));
  document.getElementById("I2").innerHTML= +JSON.stringify(section);
}