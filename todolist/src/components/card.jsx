const Card = ({ title, tasks, markDone, removeTask }) => {
  return (
    <div className="card">
      <h3>{title} :</h3>
      <ul className="task-list">
        {tasks.map((t, idx) => (
          <li
            key={idx}
            className="task-item"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              onClick={markDone ? () => markDone(t, idx) : undefined}
              style={{ cursor: markDone ? "pointer" : "default", flex: 1 }}
            >
              {t}
            </span>
            {removeTask && (
              <button
                className="delete-btn"
                onClick={() => removeTask(idx)}
                style={{ marginLeft: "10px" }}
              >
                ❌
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Card;
