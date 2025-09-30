import Sidebar from "../components/Deshboard/sidebar";
import Navbar from "../components/Deshboard/Navbar";
import StatCard from "../components/Deshboard/StatCard";
import { FiPackage, FiShoppingCart, FiStar, FiUser } from "react-icons/fi";
import Order from "../components/Deshboard/Order";

export default function Deshboard() {
  return (
    <div className="">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={FiPackage} title="total produc" value="245" />
        <StatCard icon={FiShoppingCart} title="total orders" value="128" />
        <StatCard icon={FiUser} title="total Users" value="573" />
        <StatCard icon={FiStar} title="total produc" value="4.8" />
      </div>

      <Order />
    </div>
  );
}
