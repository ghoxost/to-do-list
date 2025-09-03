import { useState } from "react";
import "./App.css";
import Button from "./components/button";
import Input from "./components/input";
import Card from "./components/card";

function App() {
  const [task, setTask] = useState("");
  const [pressedButton, setPressedButton] = useState("");

  const [dailyTasks, setDailyTasks] = useState([]);
  const [weeklyTasks, setWeeklyTasks] = useState([]);
  const [monthlyTasks, setMonthlyTasks] = useState([]);
  const [doneTasks, setDoneTasks] = useState([]);

  const handleButtonClick = (type) => {
    const targetType = type || "Daily";
    if (!task) return;

    if (targetType === "Daily") setDailyTasks([...dailyTasks, task]);
    else if (targetType === "Weekly") setWeeklyTasks([...weeklyTasks, task]);
    else if (targetType === "Monthly") setMonthlyTasks([...monthlyTasks, task]);

    setTask("");
    setPressedButton(targetType);
  };

  const markTaskDone = (task, type, idx) => {
    setDoneTasks([...doneTasks, { task, type }]);
    if (type === "Daily") setDailyTasks(dailyTasks.filter((_, i) => i !== idx));
    else if (type === "Weekly")
      setWeeklyTasks(weeklyTasks.filter((_, i) => i !== idx));
    else if (type === "Monthly")
      setMonthlyTasks(monthlyTasks.filter((_, i) => i !== idx));
  };

  const removeTask = (type, idx) => {
    if (type === "Daily") setDailyTasks(dailyTasks.filter((_, i) => i !== idx));
    else if (type === "Weekly")
      setWeeklyTasks(weeklyTasks.filter((_, i) => i !== idx));
    else if (type === "Monthly")
      setMonthlyTasks(monthlyTasks.filter((_, i) => i !== idx));
    else if (type === "Done")
      setDoneTasks(doneTasks.filter((_, i) => i !== idx));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleButtonClick(pressedButton);
  };

  return (
    <div className="container">
      <div className="controls">
        <Input task={task} setTask={setTask} onKeyPress={handleKeyPress} />
        <Button
          text="Daily"
          func={() => setPressedButton("Daily")}
          active={pressedButton === "Daily"}
        />
        <Button
          text="Weekly"
          func={() => setPressedButton("Weekly")}
          active={pressedButton === "Weekly"}
        />
        <Button
          text="Monthly"
          func={() => setPressedButton("Monthly")}
          active={pressedButton === "Monthly"}
        />
        <Button
          text="Add"
          func={() => handleButtonClick(pressedButton)}
          active={false}
        />
      </div>

      <div className="cards">
        <Card
          title="Daily Tasks"
          tasks={dailyTasks}
          markDone={(t, idx) => markTaskDone(t, "Daily", idx)}
          removeTask={(idx) => removeTask("Daily", idx)}
        />
        <Card
          title="Weekly Tasks"
          tasks={weeklyTasks}
          markDone={(t, idx) => markTaskDone(t, "Weekly", idx)}
          removeTask={(idx) => removeTask("Weekly", idx)}
        />
        <Card
          title="Monthly Tasks"
          tasks={monthlyTasks}
          markDone={(t, idx) => markTaskDone(t, "Monthly", idx)}
          removeTask={(idx) => removeTask("Monthly", idx)}
        />
        {doneTasks.length > 0 && (
          <Card
            title="Done Tasks"
            tasks={doneTasks.map((t) => t.task)}
            removeTask={(idx) => removeTask("Done", idx)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
