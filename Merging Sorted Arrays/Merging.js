const a = [10,15,20,25,30,35]
const b = [20,25,30,40,45,10]

function Merging(){
    let x = a.concat(b)
    document.getElementById("M1").innerHTML=(x);

    let sorted = x.sort(function(a,b){return a-b})
    document.getElementById("M2").innerHTML=(sorted);
}