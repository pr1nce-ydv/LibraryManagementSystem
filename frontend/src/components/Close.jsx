import { useNavigate } from "react-router-dom";
import "../Style/Close.css";
import { IoClose } from "react-icons/io5";

export default function Close() {
  const navigate = useNavigate();

  const handleCut = () => {
    navigate("/"); // jaise home ya dashboard
  };

  return (
    <button
      onClick={handleCut}
      className="close-btn"
      title="Close Page"
    >
      <IoClose />
    </button>
  );
}
