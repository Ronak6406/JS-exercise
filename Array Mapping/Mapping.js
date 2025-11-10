const array = [];
function mapping(){
    
    let x = document.getElementById("Mapping").value

    array.push(x);
    document.getElementById("M1").innerHTML = "array:-" + JSON.stringify(array);

    let newarray = array.map((nextValue) => nextValue * 2);

     document.getElementById("M2").innerHTML = "newarray:-" + JSON.stringify(newarray);


}