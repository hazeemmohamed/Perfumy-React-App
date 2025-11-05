//NavBar
function Navbar(){
  return(
    <div className="container">
      <h1 className="container__title">Perfumy</h1>
      <div >
        <ul className="container__sub">
          <li><a href="#Home" class="container__sub__link">Home |</a></li>
          <li><a href="#Product" class="container__sub__link">Product |</a></li>
          <li><a href="#About" class="container__sub__link">About |</a></li>
          <li><a href="#Contact" class="container__sub__link">Contact |</a></li>
        </ul>
      </div>
    </div>
  )
}
export default Navbar