
//fijar el estado inicial -> qué vamos a inicializar realmente? que tipo de datos son?
//llamar a la api
//convertir la respuesta
//mapearlo a nuestros datos

import { useEffect, useState } from "react"
import type { Personaje } from "../types"
const usePersonaje = ()=>{
    //crear estado inicial
    const[persona,setPersona]=useState <Personaje[]>([])
    //yo no quiero un arreglo vacío, yo necesito llenarlo con datos
    const traerPersonas = async()=>{
        try{
            //tenemos que mandar un mensajero por los datos
            const respuesta = await fetch("https://rickandmortyapi.com/api/character")
            const datos = await respuesta.json()
            const lista =  datos.results.map((p:any)=>({
                id:p.id,
                imagen:p.image,
                nombre:p.name,
                estado:p.status
            })
            )
            setPersona(lista)
        }
        catch(error){
            console.log(error)
        }
    }
    useEffect(()=>{
        traerPersonas()
    },[])
    return {persona}

}
export default usePersonaje