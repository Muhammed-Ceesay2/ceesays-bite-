



import Image from "next/image";

export default function About() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <div className="about-content">

          <p className="welcome">
            ABOUT CEESAYS BITES
          </p>

          <h1>
            Bringing People Together
            Through <span>Good Food.</span>
          </h1>

          <p className="description">
            Welcome to Ceesays Bites, where we celebrate
            the delicious taste of Gambian cuisine.
            We prepare tasty meals using fresh ingredients,
            traditional recipes and a whole lot of love.
          </p>

        </div>

        <div className="about-image">
          <Image
            src="/about-food1.jpg"
            alt="Traditional Gambian food served at Ceesays Bites"
            width={600}
            height={450}
          />
        </div>
      </section>

      <section className="about-story">
        <h2>Our Story</h2>
        <p>
          Ceesays Bites is a restaurant inspired by the
          rich food culture of The Gambia. We believe
          that food brings families and friends together
          and creates beautiful memories.
        </p>
      </section>

      <section className="about-mission">
        <h2>Our Mission</h2>
        <p>
          Our mission is to serve delicious, quality meals
          while sharing the wonderful flavours of Gambian
          cuisine. We aim to provide friendly service,
          fresh ingredients and a welcoming experience
          for every customer.
        </p>
      </section>

    </main>
  );
}
