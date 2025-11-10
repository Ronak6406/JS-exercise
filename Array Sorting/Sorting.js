const Sorting = [];

function sorting(){

    let a = document.getElementById("Sorting").value;
    
    Sorting.push(a);
    document.getElementById("sorting1").innerHTML="main array:-" +JSON.stringify(Sorting);

    let ascending = Sorting.sort(function(a,b) {return a-b}) 
    document.getElementById("sorting2").innerHTML="ascending" +JSON.stringify(ascending);

    let descending = Sorting.sort(function(a,b) {return b-a}) 
    document.getElementById("sorting3").innerHTML="descending" +JSON.stringify(descending);


} 