import homeImg from "../assets/home.png";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
export default function Home(){
    return(
        // <> <Navbar/>
        //   {/* <img src={homeImg} className="absolute top-0 z-0">
         
        //   </img> */}
        //   <Hero/>
          
        // </>
        <div
  style={{
   
    backgroundImage: `url(${homeImg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
   
  }}
>
<Navbar/>
       
   <Hero/>
   
</div>
    )
}