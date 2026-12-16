 function departamentos(){
    var xhttp = new XMLHttpRequest();	
    xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) {
            try{
                var departamentos = JSON.parse(this.responseText);
                var tabla = document.createElement("table");
                tabla.classList.add("tabla-estilo"); 
                var filaCabecera = document.createElement("tr"); 
                  var cabecera = document.createElement("th"); cabecera.innerHTML = "Codigo"; filaCabecera.appendChild(cabecera);
                  cabecera = document.createElement("th"); cabecera.innerHTML = "Nombre"; filaCabecera.appendChild(cabecera);
                 cabecera = document.createElement("th"); cabecera.innerHTML = "Jefe"; filaCabecera.appendChild(cabecera);
                  cabecera = document.createElement("th"); cabecera.innerHTML = "Presupuesto"; filaCabecera.appendChild(cabecera);
                  cabecera = document.createElement("th"); cabecera.innerHTML = "Ciudad"; filaCabecera.appendChild(cabecera);
                tabla.appendChild(filaCabecera); 
                for (var i = 0; i < departamentos.length; i++) {
                  var fila = document.createElement("tr"); 
                    var celda=document.createElement("td");celda.innerHTML=departamentos[i]["CodDept"];fila.appendChild(celda);
                    celda=document.createElement("td");celda.innerHTML=departamentos[i]["Nombre"];fila.appendChild(celda);
                    celda=document.createElement("td");celda.innerHTML=departamentos[i]["nJefe"];fila.appendChild(celda);
                    celda=document.createElement("td");celda.innerHTML=departamentos[i]["Presupuesto"];fila.appendChild(celda);
                    celda=document.createElement("td");celda.innerHTML=departamentos[i]["Ciudad"];fila.appendChild(celda); 
                  tabla.appendChild(fila);
                }
                var contenido = document.getElementById("contenido");
                contenido.innerHTML = "";
                contenido.appendChild(tabla);											
            }catch(e){
                    var mensaje = document.createElement("p");
                    mensaje.innerHTML = "Sin departamentos";
                    contenido.innerHTML = "";
                    contenido.appendChild(mensaje);
            }					
        }
    };	
    xhttp.open("GET", "e53.php", true);
    xhttp.send();
    return false;
}


 
