const array = []

function FL(){
    let x = document.getElementById("Filtering").value;

    array.push(x)

    document.getElementById("Fl1").innerHTML ="all:" + array.join(", ");

    let even = array.filter((x) => x %2 == 0)

    document.getElementById("Fl2").innerHTML ="even:" + even.join(", ");

    let odd = array.filter((x) => x %2 !== 0)

    document.getElementById("Fl3").innerHTML ="odd:"   + odd.join(", ");  

}