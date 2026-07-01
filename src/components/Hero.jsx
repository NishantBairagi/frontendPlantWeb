import polygon2 from "../assets/polygon2.png";
export default function Hero() {
    return (

        <div className="border-2 rounded-lg inline-block text-white px-4">

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-semibold">Earths's Exhale</h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-medium">"Earth Exhale" symbolizes the purity and vitality of the Earth's natural environment and its essential role in sustaining life.</p>

            <div className="flex items-center gap-3">
                <button
                    className="
      px-3 py-2
      text-sm
      sm:px-4 sm:py-2 sm:text-base
      md:px-5 md:py-3 md:text-lg
      lg:px-6 lg:py-3 lg:text-xl
      border rounded-md
    "
                >
                    Buy Now
                </button>

                <span
                    className="
      flex items-center justify-center
      w-10 h-10
      sm:w-11 sm:h-11
      md:w-12 md:h-12
      lg:w-14 lg:h-14
      border rounded-full
    "
                >
                    <img
                        src={polygon2}
                        alt="Play"
                        className="
        w-3 h-3
        sm:w-3.5 sm:h-3.5
        md:w-4 md:h-4
        lg:w-5 lg:h-5
      "
                    />
                </span>
            </div>

        </div>

    );
}