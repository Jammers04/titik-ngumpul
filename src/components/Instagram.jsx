const posts = [
  "/images/insta1.jpg",
  "/images/insta2.jpg",
  "/images/insta3.jpg",
  "/images/insta4.jpg",
  "/images/insta5.jpg",
  "/images/insta6.jpg",
];


export default function Instagram() {
  return (
    <section
      className="bg-[#FFF8F0] px-6 py-20"
    >

      <div className="mx-auto max-w-6xl">


        <h2
          className="
          mb-4
          text-center
          text-4xl
          font-serif
          font-bold
          text-[#3B0A0A]
          "
        >
          Follow Our Instagram
        </h2>



        <p
          className="
          mb-10
          text-center
          text-[#4A1010]
          "
        >
          Latest moments from Titik Ngumpul
        </p>




        <div
          className="
          grid
          grid-cols-2
          gap-4
          md:grid-cols-3
          "
        >

          {posts.map((image, index) => (

            <img
              key={index}
              src={image}
              alt="Titik Ngumpul Instagram"
              className="
              h-48
              w-full
              rounded-[24px]
              object-cover
              transition
              hover:scale-105
              "
            />

          ))}


        </div>




        <div className="mt-10 text-center">


          <a
            href="https://www.instagram.com/titikngumpul.my?igsh=MXNtamd2dXR2eXVuNA=="
            target="_blank"
            rel="noopener noreferrer"
            className="
            inline-block
            rounded-full
            bg-gradient-to-r
            from-[#833AB4]
            via-[#FD1D1D]
            to-[#FCAF45]
            px-8
            py-3
            font-semibold
            text-[#FFF8F0]
            shadow-lg
            transition
            hover:scale-105
            "
          >
            Instagram
          </a>


        </div>


      </div>


    </section>
  );
}
