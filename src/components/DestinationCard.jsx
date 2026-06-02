import { Link } from "react-router-dom";

const DestinationCard = ({
  id,
  name,
  image,
  category,
}) => {
  return (
    <div data-aos="fade-up" className="
bg-slate-900
rounded-2xl
overflow-hidden
shadow-lg
hover:-translate-y-3
hover:shadow-cyan-500/20
transition-all
duration-300
">
      <img
        src={image}
        alt={name}
        className="h-60 w-full object-cover"
      />

      <div className="p-5">
        <span className="text-cyan-400 text-sm">
          {category}
        </span>

        <h3 className="text-white text-2xl font-semibold mt-2">
          {name}
        </h3>

        <Link
          to={`/destinations/${id}`}
          className="inline-block mt-4 text-cyan-400 hover:text-cyan-300"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default DestinationCard;