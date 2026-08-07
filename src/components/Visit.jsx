export default function Visit() {
  return (
    <section className="bg-[#F8F5F2] px-6 py-20">

      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">

        <div>

          <h2 className="mb-6 text-4xl font-serif font-bold text-[#3B0A0A]">
            Visit Us
          </h2>

          <p className="mb-4 text-gray-600">
            Titik Ngumpul,
            <br />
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


          <p className="mb-6 font-bold text-[#3B0A0A]">
            📞 011-3727 8602
          </p>


          <div className="flex gap-4">

            <a
              href="tel:01137278602"
              className="
              rounded-full
              bg-black
              px-6
              py-3
              text-white
              transition
              hover:bg-[#3B0A0A]
              "
            >
              Call Now
            </a>


            <a
              href="https://maps.app.goo.gl/rgnbi2ubuE3d12Nt9"
              target="_blank"
              rel="noopener noreferrer"
              className="
              rounded-full
              border
              border-black
              px-6
              py-3
              text-black
              transition
              hover:bg-[#3B0A0A]
              hover:text-white
              "
            >
              Get Directions
            </a>

          </div>

        </div>


        <div>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1019768.6698219931!2d101.3809674!3d3.2322231!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x321577d4da74cb4f%3A0x9144dd6ba6fbb0dd!2sTitik%20Ngumpul!5e0!3m2!1sms!2smy!4v1786075154226!5m2!1sms!2smy"
            className="h-[350px] w-full rounded-2xl"
            loading="lazy"
            allowFullScreen
          ></iframe>

        </div>

      </div>

    </section>
  );
}
