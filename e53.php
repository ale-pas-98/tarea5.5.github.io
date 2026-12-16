<?php    
    $cadena_conexion = 'mysql:dbname=empresa;host=127.0.0.1;charset:utf8';
    $usuario = 'root';
    $clave = '';
    $bd = new PDO($cadena_conexion, $usuario, $clave);				
    $sql = "SELECT d.CodDept, d.Nombre, 
        COALESCE((Select CONCAT(e1.Nombre,' ' ,e1.Apellido1) 
        from empleados e1 where e1.CodEmple = d.Jefe),'') as nJefe, 
        d.Presupuesto, d.Ciudad FROM `departamentos` d 
        group by 1,2 order by 2";
    $resul = $bd->query($sql);	
    $array = iterator_to_array($resul);  
    echo json_encode($array);