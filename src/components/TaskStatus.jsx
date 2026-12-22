function TaskStatus({completed}){
    return(
        <div>
        {completed?<p>Task Completed!</p>:<p>Keep Working</p>}
        </div>
    )
}
export default TaskStatus;
