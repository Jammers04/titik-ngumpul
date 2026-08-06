const reviews = [
  {
    name: "Rizal",
    text: "Great coffee and very comfortable place.",
  },
  {
    name: "Fyfy",
    text: "Nice atmosphere. Perfect place to relax.",
  },
  {
    name: "Akbar",
    text: "Friendly staff and delicious drinks.",
  },
];

export default function Reviews() {
  return (
    <section className="bg-[#FFF8F0] px-6 py-24">

      <div className="mx-auto max-w-6xl">

        <h2 className="mb-4 text-center text-5xl font-[var(--font-logo)] font-bold text-[#3B0A0A]">
          Customer Reviews
        </h2>

        <p className="mb-14 text-center text-xl text-[#800020]">
          ⭐⭐⭐⭐⭐
          <br />
          <span className="font-semibold">
            5.0 Google Rating
          </span>
        </p>

        <div className="grid gap-8 md:grid-cols-3">

          {reviews.map((review, index) => (
            <div
              key={index}
              className="rounded-[30px] border border-[#800020] bg-[#FFF5F0] p-8 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              <p className="mb-4 text-2xl">
                ⭐⭐⭐⭐⭐
              </p>

              <p className="mb-6 leading-7 text-[#4A1010] italic">
                "{review.text}"
              </p>

              <h3 className="text-lg font-bold text-[#800020]">
                {review.name}
              </h3>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
