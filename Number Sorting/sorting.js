const num = [];
function sorting(){
    let x = document.getElementById("sorting").value;
    num.push(x)

    let ascending = num.sort (function(a,b){return a-b})
    document.getElementById("sorting1").innerHTML =ascending

    let descending = num.sort (function(a,b){return b-a})
    document.getElementById("sorting2").innerHTML =descending
}