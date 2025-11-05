import one from "../assets/images/one.jpg"
import two from "../assets/images/two.jpg"
import three from "../assets/images/three.jpg"

//Product Card
function Productcard(){
  return(
    <div className="image-container">
      <div className="image-container__card">
        <img src={two} alt="" /> 
        <p>Designer Club-Be Spoke by Perfume Lounge Men's Perfume | Premium Long Lasting Perfume</p>
      </div>
      <div className="image-container__card">
        <img src={three} alt="" />
        <p>Fogg Wood Extreme, Eau De Perfume, Long-Lasting Perfume, 100ml</p>
      </div>
      <div className="image-container__card">
        <img src={one} alt="" />
        <p>Fogg Wood Extreme, Eau De Perfume, Long-Lasting Perfume, 100ml</p>
      </div>
    </div>
  )
}

export default Productcard