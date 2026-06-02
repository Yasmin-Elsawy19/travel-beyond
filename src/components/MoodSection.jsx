const moods =[
    {
        title: "Adventure",
        icon: "🏜️",
        description :"Explore deserts , mountains , and thrilling activities ",
    },
    {
        title: "Relaxation",
         icon: "🌊",
        description :" Escape to peaceful beaches and calm destinations. ",
    },
    {
        title: "History",
        icon: "🏛️",
        description: "Discover ancient civilizations and iconic landmarks.",
    },
     {
        title: "Nature",
        icon: "🌿",
        description: "Immerse yourself in Egypt's natural beauty.",
   },

];

  const MoodSection = () => {
    return (
     <section data-aos="fade-up" className="bg-slate-900 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white text-center">
          Travel By Mood
        </h2>

        <p className="text-slate-400 text-center mt-4">
          Choose the experience you're looking for.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {moods.map((mood) => (
            <div
              key={mood.title}
              className="bg-slate-800 rounded-2xl p-6 hover:-translate-y-2 transition duration-300 cursor-pointer"
            >
              <div className="text-5xl">{mood.icon}</div>

              <h3 className="text-white text-xl font-semibold mt-4">
                {mood.title}
              </h3>

              <p className="text-slate-400 mt-3">
                {mood.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
    );
};

export default MoodSection;