import { FaSearch } from "react-icons/fa"; // magnifying glass icon

function SearchBar() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: "20px",
        padding: "5px 10px",
        width: "300px",
      }}
    >
      {/* Search input */}
      <input
        type="text"
        placeholder="Search movies..."
        style={{
          border: "none",
          outline: "none",
          flex: 1,
          fontSize: "16px",
        }}
      />

      {/* Magnifying glass */}
      <FaSearch style={{ color: "#888", cursor: "pointer" }} />
    </div>
  );
}

export default SearchBar;
