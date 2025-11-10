function palindrome() {
    let name = document.getElementById("palindrome").value;

    
    
    let reversed = name.split('').reverse().join('');

    if (name === reversed) {
        document.getElementById("palin1").innerHTML = "It is a palindrome";
    } else {
        document.getElementById("palin1").innerHTML = "It is not a palindrome";
    }
}
