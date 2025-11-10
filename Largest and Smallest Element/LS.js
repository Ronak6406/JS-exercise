const num = [];

function Ls(){
    
    let x = document.getElementById("Ls").value;

    num.push(x);
    document.getElementById("LS1").innerHTML= JSON.stringify(num);

    let ascending = num.sort(function(a,b){return a-b})



    let small = ascending[0]
    let Large = ascending[ascending.length-1]

    document.getElementById("LS2").innerHTML= "Smallest:-" + JSON.stringify(small);
    document.getElementById("LS3").innerHTML= "Largest:-" + JSON.stringify(Large);
}
