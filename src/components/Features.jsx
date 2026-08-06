import {
  FaCoffee,
  FaHome,
  FaSmile,
  FaUsers,
  FaMoon,
  FaStar,
} from "react-icons/fa";


const features = [
  {
    icon: <FaCoffee />,
    title: "Great Coffee",
    text: "Enjoy quality coffee prepared with care.",
  },
  {
    icon: <FaHome />,
    title: "Cozy Interior",
    text: "A comfortable place to relax and enjoy your time.",
  },
  {
    icon: <FaSmile />,
    title: "Friendly Service",
    text: "Warm hospitality for every customer.",
  },
  {
    icon: <FaUsers />,
    title: "Perfect Hangout",
    text: "Great place for friends and family gatherings.",
  },
  {
    icon: <FaMoon />,
    title: "Evening Vibes",
    text: "Relaxing atmosphere after a busy day.",
  },
  {
    icon: <FaStar />,
    title: "Great Reviews",
    text: "Loved by our customers in Tawau.",
  },
];


export default function Features() {
  return (
    <section
      className="
      bg-[#3B0A0A]
      px-6
      py-24
      "
    >

      <div className="mx-auto max-w-6xl">


        <h2
          className="
          mb-14
          text-center
          text-5xl
          font-serif
          font-bold
          text-[#800020]
          "
        >
          Why Visit Us
        </h2>



        <div
          className="
          grid
          gap-8
          sm:grid-cols-2
          lg:grid-cols-3
          "
        >


          {features.map((feature, index) => (

            <div
              key={index}
              className="
              rounded-[32px]
              bg-[#FFF5F0]
              border
              border-[#800020]
              p-8
              text-center
              shadow-lg
              "
            >


              <div
                className="
                mb-5
                flex
                justify-center
                text-5xl
                text-[#800020]
                "
              >
                {feature.icon}
              </div>



              <h3
                className="
                mb-3
                text-2xl
                font-bold
                text-[#800020]
                "
              >
                {feature.title}
              </h3>



              <p
                className="
                leading-7
                text-[#4A1010]
                "
              >
                {feature.text}
              </p>


            </div>

          ))}


        </div>


      </div>


    </section>
  );
}
