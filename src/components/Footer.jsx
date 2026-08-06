export default function Footer() {
  return (
    <footer className="bg-black px-6 py-12 text-white">

      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">


        <div>
          <h2 className="mb-4 text-2xl font-serif font-bold">
            Titik Ngumpul
          </h2>

          <p className="text-gray-300">
            Café in Tawau, Sabah
          </p>
        </div>


        <div>
          <h3 className="mb-4 text-lg font-bold">
            Contact
          </h3>

          <p className="text-gray-300">
            Ground Floor, Lot A2,
            <br />
            Lorong Megah 9/6,
            <br />
            91000 Tawau, Sabah
          </p>

          <p className="mt-3">
            📞 011-3727 8602
          </p>

        </div>


        <div>
          <h3 className="mb-4 text-lg font-bold">
            Follow Us
          </h3>

          <p>
            ⭐⭐⭐⭐⭐
            <br />
            5.0 Google Rating
          </p>

          <div className="mt-4 flex gap-4">

            <a href="#">
              Instagram
            </a>

            <a href="https://maps.google.com">
              Maps
            </a>

          </div>

        </div>


      </div>


      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">

        © 2026 Titik Ngumpul. All rights reserved.

      </div>


    </footer>
  );
}
