import { FaEdit } from "react-icons/fa";

function EditIcon() {
  return (
    <div>
      <button style={{backgroundColor: "transparent",border: "none",cursor: "pointer"}}>
        <FaEdit color="white" />
      </button>
    </div>
  );
}

export default EditIcon;