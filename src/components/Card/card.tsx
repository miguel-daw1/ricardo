import "./card.css"

interface Props{
    imagen:string,
    nombre:string,
    estado:string
}
function Card({imagen,nombre,estado}:Props){
    return(
        <div className="container">
            <div className="card">
            <img src={imagen} alt="imagen" />
            <div className="datos">
            <h3>{nombre}</h3>
            <h5>{estado}</h5>
            </div>
        </div>
        </div>

    )
}
export default Card