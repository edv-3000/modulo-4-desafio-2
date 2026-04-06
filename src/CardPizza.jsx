import Home from "./home"

const CardPizza = ({name, price, ingredients, img}) => {
    return (
        <div className="card" style={{ width: "18rem" }}>
            <img src={img} className="card-img-top imgcard" alt=""/>
            <div className="card-body">
                <h5 className="card-title border-bottom border-secondary">{name}</h5>
                <h5>Ingredientes</h5>
                <p className="card-text border-bottom border-secondary">{ingredients}</p>
                <h6 className="card-text">Precio: {price}</h6>
            </div>
            <div className="card-body" style={{display: "flex", gap:"20px", justifyContent:"space-around"}}>
                <a href="#" className="btn btn-secondary " >ver mas</a>
                <a href="#" className="btn btn-primary " >añadir</a>
            </div>
        </div>
    )
}
export default CardPizza