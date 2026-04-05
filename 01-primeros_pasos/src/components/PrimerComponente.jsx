import React,{useState} from 'react';

const PrimerComponente = () => {
    
//    let nombre = "Alejadnro Romero";
    let web ="concerbyyromero";
    let cusrsos = ["js","PHP","REACT","Css"]

     const [nombre,setNombre] =useState("victor");
    const cambiarNombre = (nuevoNombre) => {
        setNombre(nuevoNombre)

    }
  return (
    <div>
       <h1> PrimerComponente </h1>
       <p> este es el texo de kokito del primer componente</p>
       <p> mi nombre es {nombre} </p>
       <p> mi website es {web} </p>

<input type="text" onChange={e =>cambiarNombre(e.target.value)}  placeholder='hagale mijo'/>
       <button onClick={e => cambiarNombre("VICtOR ROBLES WEB")}> Cambiar nombre </button>
       <h2> Cursos </h2>
       <ul>
        {
            cusrsos.map((curso,indice) =>{
                return (<li key={indice}>
                    {curso}
                </li>)
            })
        }
        </ul>

    </div>
  )
}

export default PrimerComponente
