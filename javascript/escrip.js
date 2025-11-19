

function mostrar(sec){
    /** oculta las secciones y luego las despliega.
     * Nota: averigue de internet el método de querySelectorAll
    */
    document.querySelectorAll("section").forEach(s => s.style.display="none");
    document.getElementById(sec).style.display="block";
}

/*SALUD */

function presion(){
    //con if else
    let s = parseInt(document.getElementById("sis").value);
    let d = parseInt(document.getElementById("dia").value);
    let r = "";

    if(s < 120 && d < 80) r = "Normal";
    else if(s < 130 && d < 80) r = "Elevada";
    else if(s < 140 || d < 90) r = "HTA grado 1";
    else r = "HTA grado 2";

    document.getElementById("r1").innerHTML = r;
}

function temperaturas(){
    //con for
    let n = parseInt(document.getElementById("pacTemp").value);
    let suma = 0;

    for(let i=1;i<=n;i++){
        let t = parseFloat(prompt("Temperatura del paciente "+i));
        suma += t;
    }
    document.getElementById("r2").innerHTML = "Promedio: " + (suma/n).toFixed(2);
}

function fiebre(){
    //con while
    let t = 0, c = 0;
    t = parseFloat(prompt("Ingrese temperatura (0 para terminar)"));
    while(t != 0){
        if(t >= 38) c++;
        t = parseFloat(prompt("Ingrese temperatura (0 para terminar)"));
    }
    document.getElementById("r3").innerHTML = "Con fiebre: " + c;
}

function triage(){
    //con switch
    let c = document.getElementById("tri").value;
    let r;
    switch(c){
        case "1": r="Rojo"; break;
        case "2": r="Amarillo"; break;
        case "3": r="Verde"; break;
        case "4": r="Azul"; break;
        default: r="Código inválido";
    }
    document.getElementById("r4").innerHTML = r;
}

function saturacion(){
    //con do while
    let val, lista = "";
    do{
        val = prompt("SpO2 (escriba 'no' para terminar)");
        if(val !== "no") lista += val + "% - ";
    }while(val !== "no");

    document.getElementById("r5").innerHTML = lista;
}
function imc() {
    //plus
    let p = parseFloat(document.getElementById("peso").value);
    let a = parseFloat(document.getElementById("altura").value);
    let r = "";

    if (p > 0 && a > 0) {
        let imc = p / (a * a);
        if (imc < 18.5) r = "Bajo peso";
        else if (imc < 25) r = "Normal";
        else if (imc < 30) r = "Sobrepeso";
        else r = "Obesidad";

        document.getElementById("rsExtra").innerHTML =
            "IMC: " + imc.toFixed(2) + " → " + r;
    } else {
        document.getElementById("rsExtra").innerHTML = "Datos inválidos";
    }
}


/* AMBIENTE */

function aire(){
    //con if else
    let a = parseInt(document.getElementById("aqi").value);
    let r = (a<50?"Bueno":a<100?"Moderado":a<150?"Dañino": "Muy dañino");
    document.getElementById("ra1").innerHTML = r;
}

function ruido(){
    //con for
    let n = parseInt(document.getElementById("ruidoCant").value), suma=0;
    for(let i=1;i<=n;i++){
        let d = parseFloat(prompt("dB medición "+i));
        suma += d;
    }
    document.getElementById("ra2").innerHTML = "Promedio: "+(suma/n).toFixed(2);
}

function calor(){
    //con while
    let t = parseFloat(prompt("Temp (0 para terminar)"));
    let c = 0;
    while(t!=0){
        if(t>45) c++;
        t = parseFloat(prompt("Temp (0 para terminar)"));
    }
    document.getElementById("ra3").innerHTML = "Sobre 45°C: "+c;
}

function residuo(){
    //con switch
    let c=document.getElementById("res").value;
    let r;
    switch(c){
        case "1": r="Orgánico"; break;
        case "2": r="Plástico"; break;
        case "3": r="Papel/cartón"; break;
        case "4": r="Vidrio"; break;
        default: r="Inválido";
    }
    document.getElementById("ra4").innerHTML = r;
}

function rio(){
    //con do while
    let val, txt="";
    do{
        val = prompt("Nivel del río (m) o 'no'");
        if(val !== "no"){
            if(parseFloat(val)>3) txt += val+" m (ALERTA!)<br>";
            else txt += val+" m<br>";
        }
    }while(val !== "no");

    document.getElementById("ra5").innerHTML = txt;
}
function carbono() {
    //plus
    let k = parseFloat(document.getElementById("kwh").value);

    if (k > 0) {
        // El factor estándar es de 0.43 kg CO₂ por kWh
        let anual = k * 12 * 0.43;
        document.getElementById("raExtra").innerHTML =
            "Huella anual: " + anual.toFixed(2) + " kg de CO₂";
    } else {
        document.getElementById("raExtra").innerHTML = "Dato incorrecto";
    }
}


/*  ASTRONOMÍA */

function brillo(){
    //con if else
    let m = parseFloat(document.getElementById("mag").value);
    let r;
    if(m<1) r="Extremadamente brillante";
    else if(m<2) r="Muy brillante";
    else if(m<4) r="Brillante";
    else if(m<6) r="Débil";
    else r="No visible";
    document.getElementById("as1").innerHTML = r;
}

function distancias(){
    //con for
    let n = parseInt(document.getElementById("distCant").value);
    let suma=0;
    for(let i=1;i<=n;i++){
        let d = parseFloat(prompt("Distancia en millones de km "+i));
        suma+=d;
    }
    document.getElementById("as2").innerHTML = "Promedio: "+(suma/n).toFixed(2)+" millones km";
}

function crateres(){
    //con while
    let d = parseFloat(prompt("Diámetro (0 para terminar)"));
    let c=0;
    while(d!=0){
        if(d>50) c++;
        d = parseFloat(prompt("Diámetro (0 para terminar)"));
    }
    document.getElementById("as3").innerHTML = "Cráteres >50 km: "+c;
}

function cuerpo(){
    //con switch
    let c = document.getElementById("cel").value;
    let r;
    switch(c){
        case "1": r="Estrella"; break;
        case "2": r="Planeta"; break;
        case "3": r="Cometa"; break;
        case "4": r="Asteroide"; break;
        case "5": r="Galaxia"; break;
        default: r="Código inválido";
    }
    document.getElementById("as4").innerHTML = r;
}

function luz(){
    //con do while
    let val, txt="";
    do{
        val = prompt("Lux o 'no'");
        if(val !== "no"){
            if(parseFloat(val)<5) txt += val+" lux (Noche profunda)<br>";
            else txt += val+" lux<br>";
        }
    }while(val !== "no");

    document.getElementById("as5").innerHTML = txt;
}
function convertirLy() {
    //plus
    let ly = parseFloat(document.getElementById("ly").value);

    if (ly > 0) {
        // 1 año luz ≈ 9.461e12 km
        let km = ly * 9.461e12;
        document.getElementById("asExtra").innerHTML =
            ly + " años luz = " + km.toLocaleString("es-ES") + " km";
    } else {
        document.getElementById("asExtra").innerHTML = "Ingrese un número válido";
    }
}