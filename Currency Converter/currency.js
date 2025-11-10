function INRtoUSD(){
    let INR = document.getElementById("INR").value;

    let USD = INR * 88;
    document.getElementById("USD").value=USD


}
function USDtoINR(){
    let USD = document.getElementById("USD").value;

    let INR = USD/88;
    document.getElementById("INR").value=INR

}