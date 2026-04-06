import Footer from "./../../components/Footer/Footer";
import Navbar from "./../../components/Navbar/Navbar";
import "./Home.css";
import BodyContainer from "../../components/BodyContainer/BodyContainer";
import { PRODUCTS } from "./../../config";
import ProductCard from "../../components/ProductCard/ProductCard";



function Home() {
  return (

    <div><Navbar active="home" />
      <BodyContainer>

        <div className="products-container">
          {PRODUCTS.map((product) => {
            return (
              <ProductCard product={product} />
            );


          })}</div>


      </BodyContainer>
      <Footer />
    </div>
  );
}

export default Home;