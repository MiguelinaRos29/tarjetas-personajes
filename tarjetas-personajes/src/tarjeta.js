function Tarjeta (props) {
    return (
        <div>
             <h2>{props.nombre}</h2>
             <p>{props.descripcion}</p>
             <button onClick={props.onEliminar}>Eliminar</button>
            </div>
       
    );
    }
    export default Tarjeta;