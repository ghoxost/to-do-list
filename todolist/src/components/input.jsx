const Input = ({ task, setTask, onKeyPress }) => {
  return (
    <input
      type="text"
      placeholder="Type something..."
      value={task}
      onChange={(e) => setTask(e.target.value)}
      onKeyDown={onKeyPress}
    />
  );
};

export default Input;
