


type FoodCardProps = {
  name: string;
  price: string;
};

export default function FoodCard({
  name,
  price,
}: FoodCardProps) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{price}</p>
    </div>
  );
}
