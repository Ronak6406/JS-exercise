function prime(){
    let num = document.getElementById("pri").value;
    let flag = true; 

    for (let i = 2 ; i < num ; i++){
        if (num % i == 0){
            flag = false;
        }
    }

    if (flag == true){
        document.getElementById("pri1").innerHTML = "Prime Number" ;
    }

    else{
        document.getElementById("pri1").innerHTML = "Not Prime Number";
        
    }

}