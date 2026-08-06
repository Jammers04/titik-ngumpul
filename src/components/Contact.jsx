export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#3B0A0A] px-6 py-20"
    >

      <div className="mx-auto max-w-4xl">


        <h2
          className="
          mb-10
          text-center
          text-4xl
          font-serif
          font-bold
          text-[#F5E6D3]
          "
        >
          Contact Us
        </h2>



        <form
          className="
          space-y-6
          rounded-2xl
          bg-[#FFF5F0]
          p-8
          shadow-md
          "
        >


          <input
            type="text"
            placeholder="Your Name"
            className="
            w-full
            rounded-xl
            border
            border-[#E5CACA]
            p-3
            text-[#4A1010]
            outline-none
            focus:border-[#800020]
            "
          />



          <input
            type="email"
            placeholder="Your Email"
            className="
            w-full
            rounded-xl
            border
            border-[#E5CACA]
            p-3
            text-[#4A1010]
            outline-none
            focus:border-[#800020]
            "
          />



          <input
            type="tel"
            placeholder="Your Phone"
            className="
            w-full
            rounded-xl
            border
            border-[#E5CACA]
            p-3
            text-[#4A1010]
            outline-none
            focus:border-[#800020]
            "
          />



          <textarea
            placeholder="Your Message"
            rows="5"
            className="
            w-full
            rounded-xl
            border
            border-[#E5CACA]
            p-3
            text-[#4A1010]
            outline-none
            focus:border-[#800020]
            "
          ></textarea>



          <button
            type="submit"
            className="
            rounded-full
            bg-[#800020]
            px-8
            py-3
            font-semibold
            text-[#F5E6D3]
            transition
            hover:bg-[#F5E6D3]
            hover:text-[#3B0A0A]
            "
          >
            Send Message
          </button>


        </form>


      </div>


    </section>
  );
}
