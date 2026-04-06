import Footer from "./../../components/Footer/Footer";
import Navbar from "./../../components/Navbar/Navbar";
import "./Contact.css";
import BodyContainer from "../../components/BodyContainer/BodyContainer";


function Contact() {
    return ( <div>
        <Navbar active="contact"/>
       <BodyContainer> <h1>Contact Us</h1></BodyContainer>
        <Footer />
    </div>
    );
}

export default Contact;