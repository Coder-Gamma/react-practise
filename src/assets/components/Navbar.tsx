import { Link } from "react-router-dom";
import { Globe } from "lucide-react";
const Navbar = () => {
  return (
    <div>
      <nav className="flex justify-between px-18 py-4 text-xl fixed top-0 left-0 w-full z-50 bg-white ">
        <div>
          <Link className="text-3xl font-extrabold text-gray-700" to="/">
            fiverr.
          </Link>
        </div>
        <div className="flex gap-8 items-center">
          <select
            name=""
            id=""
            className=" px-2 py-1 rounded-xl hover:bg-gray-100"
          >
            <option value="fiverr pro" selected>
              Fiverr Pro
            </option>
          </select>
          <select
            name=""
            id=""
            className="text-gray-600  px-2 py-1 rounded-xl hover:bg-gray-100"
          >
            <option value="fiverr pro" selected>
              Explore
            </option>
          </select>
          <div className="flex gap-2 text-gray-600 items-center">
            <Globe size={18} />
            <Link to="/">EN</Link>
          </div>

          <Link className="text-gray-600" to="/">
            Become a Seller
          </Link>
          <Link className="text-gray-600" to="/">
            Sign in
          </Link>
          <button className="border px-4 py-1 rounded-xl hover:bg-gray-700 hover:text-white">
            Join
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
