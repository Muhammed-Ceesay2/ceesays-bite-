

import FoodCard from "@/components/FoodCard";

export default function Menu() {
  return (
    <main className="menu-page">

      <section className="menu-heading">
        <p className="welcome">CEESAYS BITES</p>

        <h1>Our Delicious Menu</h1>

        <p>
          Discover the wonderful flavours of Gambian cuisine.
          Fresh meals prepared with love.
        </p>
      </section>

      <section className="menu-grid">

        <FoodCard
          name="Chicken Yassa"
          price="D500"
          description="Delicious marinated chicken cooked with onions, lemon and spices."
          image="/yassa.jpg"
        />

        <FoodCard
          name="Domoda"
          price="D350"
          description="Traditional Gambian peanut stew served with delicious rice."
          image="/domoda.jpg"
        />

      </section>

    </main>
  );
}
