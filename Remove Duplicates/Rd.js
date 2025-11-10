const array= [];
function Removeduplicates(){
  let x = document.getElementById("RD").value;

  array.push(x)
  document.getElementById("Rd2").innerHTML="array" +JSON.stringify(x);

    let remove= [...new Set(array)]
    document.getElementById("Rd1").innerHTML="main array:-" +JSON.stringify(remove);

}