
import FoodCard from "@/components/FoodCard";

export default function Menu() {
  return (
    <main>
      <h1>Our Menu</h1>

      <FoodCard name="Chicken Yassa" price="D500" />

      <FoodCard name="Domoda" price="D350" />
    </main>
  );
}