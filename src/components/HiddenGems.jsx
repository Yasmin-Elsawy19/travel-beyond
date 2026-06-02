import { div, section } from "framer-motion/client";

const hiddenGems = [
  {
    name: "Magic Lake",
    image:
      "https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg",
  },
  {
    name: "White Desert",
    image:
      "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
  },
  {
    name: "Colored Canyon",
    image:
      "https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg",
  },
];

const HiddenGems = () => {
    return(
        <section data-aos="fade-up" className="bg-slate-950 py-20 px-6"> 
        <div className="max-w-7x1 mx-auto">
            <h2 className="text-4xl font-bold text-white mb-12">
                Hidden Gems
            </h2>
        <div className="grid md:grid-cols-3 gap-8">
            {hiddenGems.map((place)=>(
                <div
                 key ={place.name}
                 className="relative rounded-2xl overflow-hidden h-96"
                 >
                    <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                    <h3 className="absolute bottom-6 left-6 text-white text-2xl font-bold">
                        {place.name}
                    </h3>

                </div>
            ))}

        </div>
        </div>  
        </section>
    );
};

export default HiddenGems;