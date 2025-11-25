import {FaPlus} from "react-icons/fa"; 

function AddIcon() {
  return (
    <div>
      <button style={{backgroundColor: "transparent",border: "none",cursor: "pointer"}}>
        <FaPlus color="white"/>
      </button>
    </div>
  );
}

export default AddIcon;

