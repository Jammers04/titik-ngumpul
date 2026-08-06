export default function Visit() {
  return (
    <section
      className="bg-[#F8F5F2] px-6 py-20"
    >

      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">

        <div>

          <h2 className="mb-6 text-4xl font-serif font-bold">
            Visit Us
          </h2>


          <p className="mb-4 text-gray-600">
            Ground Floor,
            <br />
            Lot A2,
            <br />
            Lorong Megah 9/6,
            <br />
            91000 Tawau,
            <br />
            Sabah
          </p>


          <p className="mb-6 font-bold">
            📞 011-3727 8602
          </p>


          <div className="flex gap-4">

            <a
              href="tel:01137278602"
              className="rounded-full bg-black px-6 py-3 text-white"
            >
              Call Now
            </a>


            <a
              href="https://maps.google.com/?q=Titik+Ngumpul+Tawau"
              target="_blank"
              className="rounded-full border border-black px-6 py-3"
            >
              Get Directions
            </a>

          </div>

        </div>


        <div>

          <iframe
            src="https://www.google.com/maps?q=Tawau%20Sabah&output=embed"
            className="h-[350px] w-full rounded-2xl"
            loading="lazy"
          ></iframe>

        </div>


      </div>

    </section>
  );
}
