function CelsiustoFahrenheit(){
    let Celsius = document.getElementById("Celsius").value;

    let Fahrenheit = celsius => (celsius * 9/5) + 32;

    document.getElementById("Fahrenheit").value=Fahrenheit;
}

function FahrenheittoCelsius(){
    let Fahrenheit = document.getElementById("Fahrenheit").value;

    let celsius = (Fahrenheit - 32) * 5 / 9;

    document.getElementById("Celsius").value = celsius;
}