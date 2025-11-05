
import Navbar from "./components/Navbar"
import Searchbar from "./components/Searchbar"
import Productcard from "./components/Productcard"
import About from "./components/About"
import Footer from "./components/Footer"

function App(){
    return(
    <div>
        <Navbar></Navbar>
        <Searchbar></Searchbar>
        <Productcard></Productcard>
        <About></About>
        <Footer></Footer>
    </div>
    );    
}

export default App