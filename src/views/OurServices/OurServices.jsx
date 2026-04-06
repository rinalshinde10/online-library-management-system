import Footer from "./../../components/Footer/Footer";
import Navbar from "./../../components/Navbar/Navbar";
import "./OurServices.css";
import BodyContainer from "../../components/BodyContainer/BodyContainer";

function OurServices() {
    return (
    <div>
        <Navbar active="our-services"/>
   <BodyContainer> <h1>Our Services</h1></BodyContainer>
    <Footer />
    </div>
    );
}

export default OurServices;