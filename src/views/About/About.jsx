import Footer from "./../../components/Footer/Footer";
import Navbar from "./../../components/Navbar/Navbar";
import "./About.css";
import BodyContainer from "../../components/BodyContainer/BodyContainer";
import PageTitle from "../../components/PageTitle/PageTitle";



function About() {
    return ( 
    <div>
        <Navbar active="about"/>
         <PageTitle title="About Us" />  
       <BodyContainer> 
        <p className="text">It is a modern digital platform built to make reading, learning, and knowledge sharing simple and accessible to everyone. Whether you’re a student, teacher, or lifelong learner, Digital Library connects you to a collection of books and study materials through an easy-to-use online library system.With Digital Library, we aim to empower readers and authors by providing an engaging space to explore, publish, and collaborate. We believe in the transformative power of book and the importance of connecting communities through knowledge.</p>
         <div className="about-card">

         
          <h3 className="book-name"> Extensive Digital Library</h3>
          <p className="book-name">Explore thousands of books and research materials from diverse genres and domains.
                    Our digital library supports educators and avid readers worldwide.</p>
               
                
            
            
         </div>
       </BodyContainer>
        <Footer /> 
    </div>
    );
}

export default About;