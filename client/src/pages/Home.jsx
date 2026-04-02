import Description from "../components/Description"
import GenrateButton from "../components/GenrateButton"
import Header from "../components/Header"
import Steps from "../components/Steps"
import Testimonial from "../components/Testimonial"

const Home = () => {
  return (
    <div>

      <Header/>  
      <Steps/>
      <Description/>
      <Testimonial/>
      <GenrateButton/>
    </div>
  )
}

export default Home