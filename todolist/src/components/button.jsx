const Button = ({ text, func, active }) => {
  return (
    <button onClick={func} className={active ? "active" : ""}>
      {text}
    </button>
  );
};

export default Button;
