import { Link } from "react-router";
import bannerImg from "../assets/hero_image.png";

const Banner = () => {
  return (
    <>
      <div className="w-full">
        <div className="flex flex-col-reverse lg:flex-row justify-between items-center px-6 md:px-12 lg:px-20 py-16 md:py-24 lg:py-28">
          {/* Left Section */}
          <div className="w-full lg:w-1/2 text-center lg:text-left mt-8 lg:mt-0">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl leading-normal lg:leading-snug font-bold">
              Supercharge your meetings and make them effective
            </h1>
            <p className="py-4 sm:py-6 text-sm sm:text-base md:w-4/5 mx-auto lg:mx-0">
              Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
              quasi. In deleniti eaque aut repudiandae et a id nisi.
            </p>
            <Link to="/video-conference">
              <button className="btn btn-primary rounded-full mt-2 sm:mt-4">Start Meeting Now</button>
            </Link>
          </div>

          {/* Right Section */}
          <div className="w-full lg:w-1/2 max-w-sm md:max-w-md lg:max-w-lg shrink-0 shadow-2xl">
            <img
              src={bannerImg}
              alt="Banner"
              className="w-full mx-auto rounded-md"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;