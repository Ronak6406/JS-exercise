
function budget(){

    let name = document.getElementById("N1").value
    let amount = document.getElementById("A1").value

    let type;

    if(amount>0){
        type = "Income";
    }else{
        type = "Expanse";
    }

    let transaction = JSON.parse(localStorage.getItem("items"))

    if(transaction == null){
        transaction = [];
    }

    transaction.push({
        name : name,
        amount : amount,
        type : type,
    });

    localStorage.setItem("items", JSON.stringify(transaction))

    let total = 0;
    let Income = 0;
    let Expanse = 0;

    transaction.forEach(X => {
        total += parseInt (X.amount);
        if (X.type == "Income"){
            Income += parseInt(X.amount);
        }else{
            Expanse += parseInt(X.amount);
        }
    })

    document.getElementById("m1").innerHTML= Income;
    document.getElementById("m2").innerHTML= Expanse;
    document.getElementById("balance").innerHTML= total;

    let list =document.getElementById("list");
    let li = document.createElement("li")
    let text = document.createTextNode(name +" " + amount)

    li.appendChild(text)
    list.appendChild(li)


}
