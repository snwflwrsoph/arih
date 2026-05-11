import React from "react";
import introVideo from "../assets/arih_video.mp4"

const LandingPage:React.FC = () => {
    return(
        <div className="w-screen h-screen">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="object-cover"
            >
                <source src= {introVideo} type="video/mp4" />
            </video>

        </div>
    )
}

export default LandingPage;