import Footer from "../../components/Footer/Footer";
import Navbar from "../../components/Navbar/Navbar";
import "./Home.css";
import BodyContainer from "../../components/BodyContainer/BodyContainer";

function Home() {
    return (
    <div><Navbar/>
    <BodyContainer><h1>Home page</h1></BodyContainer>
    <Footer />
    </div>
    );
}

export default Home;