export default function Hero() {
  return (
    <section
      className="
      relative
      flex
      min-h-screen
      items-center
      justify-center
      bg-cover
      bg-center
      "
      style={{
        backgroundImage: "url('/images/hero.jpg')",
      }}
    >

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>



      <div
        className="
        relative
        z-10
        grid
        w-full
        max-w-6xl
        items-center
        gap-10
        px-6
        md:grid-cols-2
        "
      >



        {/* LEFT SIDE */}

        <div
          className="
          text-center
          md:text-left
          "
        >


          <p
            className="
            mb-4
            uppercase
            tracking-[4px]
            text-[#F5E6D3]
            "
          >
            Café in Tawau, Sabah
          </p>



          <h1
            className="
            mb-6
            text-6xl
            font-serif
            font-bold
            text-[#F5E6D3]
            md:text-8xl
            "
          >
            Titik Ngumpul
          </h1>




          <p
            className="
            max-w-xl
            text-lg
            text-[#FFF8F0]
            "
          >
            Setiap ngumpul pasti ada titiknya.
          </p>


        </div>







        {/* RIGHT SIDE - OPENING HOURS */}


        <div
          className="
          mx-auto
          w-full
          max-w-sm
          rounded-3xl
          bg-[#F5E6D3]
          p-8
          text-center
          shadow-lg
          "
        >


          <h3
            className="
            mb-5
            text-xl
            font-bold
            tracking-widest
            text-[#3B0A0A]
            "
          >
            OPENING HOURS
          </h3>




          <p
            className="
            mb-4
            font-sans
            text-base
            font-medium
            text-[#3B0A0A]
            "
          >
            Monday Off Day
          </p>





          <div
            className="
            mb-5
            font-sans
            text-[#3B0A0A]
            "
          >

            <p className="text-base font-medium">
              Wednesday to Friday
            </p>


            <p className="text-lg font-bold">
              6:00 PM - 11:00 PM
            </p>


          </div>





          <div
            className="
            font-sans
            text-[#3B0A0A]
            "
          >

            <p className="text-base font-medium">
              Weekends
            </p>


            <p className="text-lg font-bold">
              11:00 AM - 11:00 PM
            </p>


          </div>



        </div>



      </div>


    </section>
  );
}
