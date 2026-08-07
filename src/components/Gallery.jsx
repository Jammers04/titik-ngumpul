export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-[#FFF8F0] px-6 py-32"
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

          {/* Image 1 */}
          <img
            src="/images/IMG_20260805_193209_204.jpg"
            alt="Titik Ngumpul Cafe"
            className="
            h-80
            w-full
            rounded-3xl
            object-cover
            shadow-lg
            "
          />


          {/* Video */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="
            h-[500px]
            w-full
            rounded-3xl
            object-cover
            shadow-lg
            md:row-span-2
            "
          >
            <source
              src="/videos/snaptik_7655550610925833492_v3.mp4"
              type="video/mp4"
            />
          </video>


          {/* Image 2 */}
          <img
            src="/images/IMG_20260805_193220_761.jpg"
            alt="Coffee"
            className="
            h-80
            w-full
            rounded-3xl
            object-cover
            shadow-lg
            "
          />


          {/* Image 3 */}
          <img
            src="/images/insta3.jpg"
            alt="Food"
            className="
            h-80
            w-full
            rounded-3xl
            object-cover
            shadow-lg
            "
          />


          {/* Image 4 */}
          <img
            src="/images/insta4.jpg"
            alt="Cafe Interior"
            className="
            h-80
            w-full
            rounded-3xl
            object-cover
            shadow-lg
            "
          />


          {/* Image 5 */}
          <img
            src="/images/insta5.jpg"
            alt="Cafe Moment"
            className="
            h-80
            w-full
            rounded-3xl
            object-cover
            shadow-lg
            "
          />


          {/* Image 6 */}
          <img
            src="/images/insta6.jpg"
            alt="Titik Ngumpul"
            className="
            h-80
            w-full
            rounded-3xl
            object-cover
            shadow-lg
            "
          />


        </div>

      </div>

    </section>
  );
}
