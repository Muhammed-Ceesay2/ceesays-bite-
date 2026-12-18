
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      {/* Navigation Bar */}
     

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
    </main>
  );
}
