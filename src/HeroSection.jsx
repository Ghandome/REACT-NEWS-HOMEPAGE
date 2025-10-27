import "./App.css";
import image from "./assets/image-web-3-desktop.jpg";

function HeroSection() {

    return (
        
        <div className="main-hero-container">


            <div className="first-mini-hero">
                
                <img src={image} alt="web3-image" className="web3-desktop"/>

                <div className="combine">

                    <div className="sub-combine-1">

                        <h1> The Bright <br />
                     Future of <br /> Web 3.0 ?</h1>

                    </div>

                    <div className="sub-combine-2">

                        <p>We dive into the next evolution of the web that <br /> claims to put the power the platforms back <br /> into the hands of the people. But is it really <br /> fulfilling its promise?</p>
                     <button>READ MORE</button>

                    </div>
                     
                </div>

            </div>

            

            <div className="second-mini-hero">
                <h1>New</h1>

                <div className="general-news">

                    <div className="hydrogen">
                        <h3>Hydrogen VS Electric Cars</h3>
                        <p>Will hydrogen-fueled cars ever catch up to EVS</p>
                    </div>

                    <div className="artistry">
                        <h3>The Downsides of AI Artistry</h3>
                        <p>What are the possible adverse effects of on demand AI image generation</p>
                    </div>

                    <div className="funding">
                        <h3>Is VC Funding Drying Up?</h3>
                        <p>Private funding by VC firms is down 50% YOY. We take a look at what that means</p>
                    </div>

                </div>
            </div>


        </div>
    )
}




export default HeroSection;