import Navbar from "./components/Navbar";
import Sidebar from"./components/Sidebar";
import TaskCard from"./components/TaskCard";
import TaskStatus from"./components/TaskStatus";
function App() {
  return (
    <div>
      <Navbar />
      
      <h1>Let's gooo! </h1>
      <Sidebar title="today's overview"
      description="Here is your study progress."/>
      <TaskCard heading="Today's Tasks" count="5 tasks remaining" />
      <TaskCard heading="Completed Tasks" count="8 tasks completed" />
      <TaskStatus completed={true}/>
    </div>

  );
}

export default App;
