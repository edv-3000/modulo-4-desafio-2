import CardPizza from "./CardPizza";
import Header from "./header";
import espanola from "./assets/española.jpg";
import pepperoni from "./assets/peperoni.jpg";
import napolitana from "./assets/napolitana.jpg";

const Home = () => {
  return (
    <>
      <Header />
      <div
        className="totalcardpizza"
        style={{ display: "flex", justifyContent: "space-around" }}
      >
        <CardPizza
          name="Napolitana"
          price={5950}
          ingredients={["mozzarella ", "tomates ", "jamón ", "orégano "]}
          img={napolitana}
        />
        <CardPizza
          name="Española"
          price={6950}
          ingredients={[
            "mozzarella ",
            "gorgonzola ",
            "parmesano ",
            "provolone ",
          ]}
          img={espanola}
        />
        <CardPizza
          name="Pepperoni"
          price={6950}
          ingredients={["mozzarella ", "pepperoni ", "orégano "]}
          img={pepperoni}
        />
      </div>
    </>
  );
};

export default Home

