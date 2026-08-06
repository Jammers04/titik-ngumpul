export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-[#FFF8F0] px-6 py-24"
    >

      <div className="mx-auto max-w-6xl">


        <p
          className="
          mb-3
          text-center
          text-sm
          uppercase
          tracking-[3px]
          text-[#800020]
          "
        >
          Our Gallery
        </p>


        <h2
          className="
          mb-6
          text-center
          text-5xl
          font-serif
          font-bold
          text-[#3B0A0A]
          "
        >
          Gallery
        </h2>


        <p
          className="
          mx-auto
          mb-12
          max-w-3xl
          text-center
          text-lg
          text-[#4A1010]
          "
        >
          Explore the cozy atmosphere, delicious drinks,
          and memorable moments at Titik Ngumpul.
        </p>



        <div
          className="
          grid
          gap-6
          md:grid-cols-3
          "
        >

          {/* Gambar akan masuk di sini */}

        </div>


      </div>


    </section>
  );
}
