




import Image from "next/image";

type FoodCardProps = {
  name: string;
  price: string;
  description: string;
  image: string;
};

export default function FoodCard({
  name,
  price,
  description,
  image,
}: FoodCardProps) {
  return (
    <div className="food-card">

      <Image
        src={image}
        alt={name}
        width={400}
        height={300}
        className="food-card-image"
      />

      <div className="food-card-content">

        <h2>{name}</h2>

        <p>{description}</p>

        <h3>{price}</h3>

      </div>
    </div>
  );
}
