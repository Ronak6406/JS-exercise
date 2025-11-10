const array =[];

function sum (){
    let a = document.getElementById("S1").value;
    array.push(a)
    document.getElementById("S2").innerHTML ="main array:-" +JSON.stringify(array);

    let sum = 0;
    for (let i = 0; i< array.length;i++)
        sum += parseInt(array[i]);
    document.getElementById("S3").innerHTML = "Sum:" + sum;


    let avereage = sum/array.length;

    document.getElementById("S4").innerHTML = "Average" + avereage;
}