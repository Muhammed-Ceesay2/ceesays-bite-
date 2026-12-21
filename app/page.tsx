import FoodCard from "@/components/FoodCard";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="welcome">
            WELCOME TO CEESAYS BITES
          </p>

          <h2>
            Good Food.
            <br />
            Great <span>Moments.</span>
          </h2>

          <p className="description">
            Enjoy delicious meals prepared with love,
            fresh ingredients and unforgettable flavours.
          </p>

          <Link href="/menu" className="explore-btn">
            Explore Our Menu →
          </Link>
        </div>

        <div className="hero-image">
          <Image
            src="/food.jpg"
            alt="Freshly prepared delicious meal at Ceesays Bites"
            width={600}
            height={500}
            priority
          />
        </div>
      </section>

      
{/* Featured Meals Section */}
<section className="featured-meals">

  <div className="featured-heading">
    <p className="welcome">TASTE THE DIFFERENCE</p>
    <h2>Our Popular Meals</h2>
    <p>
      Enjoy some of our favourite dishes,
      freshly prepared with love.
    </p>
  </div>

  <div className="menu-grid">

    <FoodCard
      name="Chicken Yassa"
      price="D500"
      description="Tender chicken cooked with onions, lemon and traditional spices."
      image="/yassa.jpg"
    />

    <FoodCard
      name="Domoda"
      price="D350"
      description="Traditional Gambian peanut stew served with rice."
      image="/domoda.jpg"
    />

  </div>

  <div className="featured-link">
    <a href="/menu" className="explore-btn">
      View Full Menu →
    </a>
  </div>

</section>

    </main>
  );
}
