import React from "react";
import introVideo from "../assets/arih_video.mp4";

const LandingPage:React.FC = () => {
    return(
        //video hero section
        <div>
            <div className=" relative w-full h-screen overflow-hidden">
                {/* HOLAA AQUI TE QUEDASTE: HACER QUE EL VIDEO SEA UN FONDO DE DIV !!! */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="
                        absolute
                        inset-0
                        w-full
                        h-full
                        object-cover"
                >
                    <source src= {introVideo} type="video/mp4" />
                </video>
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-arih-black/40"></div>

                {/* CONTENT */}
                <div className="pt-20 pl-13 relative z-10 flex flex-col gap-30 h-full items-center justify-start">
                    <div className="flex gap-60 w-full text-start">
                        <h1 className="text-arih-cream font-monospaced font-semibold"> 
                            I.
                        </h1>
                        <h1 className="text-arih-cream font-monospaced font-semibold"> 
                            I hope the things we love are the things you love too.
                        </h1>
                    </div>
                    
                    <h1 className="w-full text-center text-arih-cream font-monospaced font-semibold"> 
                        Western-Korean fusion noodles and new-wave beverages for everyday life.
                    </h1>
                    <div className="flex gap-60 w-full text-start">
                        <h1 className="text-arih-cream font-monospaced font-semibold"> 
                            II.
                        </h1>
                        <h1 className="text-arih-cream font-monospaced font-medium"> 
                            우리가 좋아하는 걸 너희도 좋아해줬으면 좋겠어.
                        </h1>
                    </div>
                    <div className="w-full flex flex-col">
                        <h1 className=" text-start font-normal-title font-medium text-arih-cream text-9xl">
                            Modern wellness
                        </h1>
                        <h1 className=" text-start font-normal-title font-medium text-arih-cream text-9xl">
                            rooted in tradition.
                        </h1>
                    </div>
                </div>
            </div>
            <div className="flex justify-center w-full pt-10 px-10 bg-arih-black space-y-15">
                <p className="w-full text-arih-cream text-justify font-[490] text-6xl leading-17 tracking-wide">
                    Bringing harmony, health, and happiness into everyday life. From Western and Korean fusion noodles to clean-ingredient energy drinks and new wave sodas, our mission is to deliver everyday essentials that meet you where you are. Find your rhythm, and find harmony and happiness in every moment.
                </p>
            </div>
        </div>
        
    );
};

export default LandingPage;