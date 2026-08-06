export default function Menu() {

  const categories = [
    {
      title: "☕ Signature Drink",
      items: [
        ["Caramel Macchiato", "RM 15"],
        ["Santan Latte", "RM 15"],
        ["Banana Pudding Matcha", "RM 15"],
        ["Ube Latte", "RM 13"],
      ],
    },

    {
      title: "☕ Coffee",
      subtitle: "Prices are listed as Hot / Cold",
      items: [
        ["Americano", "RM 9 / RM 10"],
        ["Latte", "RM 10 / RM 11"],
        ["Butterscotch Latte", "RM 11 / RM 12"],
        ["Hazelnut Latte", "RM 11 / RM 12"],
        ["Vanilla Latte", "RM 11 / RM 12"],
        ["Spanish Latte", "RM 13 / RM 14"],
        ["Mocha", "RM 13 / RM 14"],
      ],
    },

    {
      title: "🍵 Matcha",
      items: [
        ["Matcha Latte", "RM 13"],
        ["Strawberry Matcha Latte", "RM 15"],
        ["Ube Matcha Latte", "RM 15"],
      ],
    },

    {
      title: "🍫 Chocolate",
      items: [
        ["Hot Chocolate Seasalt", "RM 11"],
        ["Iced Chocolate Seasalt", "RM 13"],
        ["Strawberry Chocolate", "RM 15"],
      ],
    },

    {
      title: "➕ Add-On",
      items: [
        ["Oat Milk", "RM 2"],
        ["Vanilla Cold Foam", "RM 1"],
      ],
    },
  ];


  return (
    <section
      id="menu"
      className="bg-[#3B0A0A] px-6 py-24"
    >

      <div className="mx-auto max-w-5xl">


        {/* TITLE */}

        <h2
          className="
          mb-12
          text-center
          text-5xl
          font-bold
          tracking-widest
          text-[#F5E6D3]
          "
        >
          MENU
        </h2>



        {/* MENU CARD */}

        <div className="space-y-6">


          {categories.map((category, index) => (

            <div
              key={index}
              className="
              rounded-[32px]
              bg-[#FFF5F0]
              p-8
              border
              border-[#800020]
              shadow-xl
              "
            >


              <h3
                className="
                mb-4
                text-2xl
                font-bold
                text-[#800020]
                "
              >
                {category.title}
              </h3>



              {category.subtitle && (

                <p
                  className="
                  mb-6
                  text-sm
                  text-[#5A3030]
                  "
                >
                  {category.subtitle}
                </p>

              )}



              <div className="space-y-5">


                {category.items.map((item, i) => (

                  <div
                    key={i}
                    className="
                    flex
                    items-center
                    justify-between
                    border-b
                    border-[#E5CACA]
                    pb-3
                    "
                  >


                    <span
                      className="
                      text-base
                      font-medium
                      text-[#4A1010]
                      "
                    >
                      {item[0]}
                    </span>



                    <span
                      className="
                      font-bold
                      text-[#800020]
                      "
                    >
                      {item[1]}
                    </span>


                  </div>

                ))}


              </div>


            </div>

          ))}


        </div>


      </div>


    </section>
  );
}
