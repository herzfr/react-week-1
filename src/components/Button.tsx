type ButtonProps = {
  mode: "update" | "submit";
  onClick: () => void;
};

export function Button({ mode, onClick }: ButtonProps) {
  const titleButton = mode === "submit" ? "Submit" : "Update";

  const handleClick = () => {
    onClick();
  };

  return (
    <div className="app-button">
      <button type={mode === "submit" ? mode : "button"} onClick={handleClick}>
        {titleButton}
      </button>
    </div>
  );
}
