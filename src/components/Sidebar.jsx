function Sidebar({title,description}){
    return(
    
        <aside>
             <h1>{title}</h1>
        <p>{description}</p>
            <h3>
                Menu
            </h3>
            <ul>
                <li>
                    Overview
                </li>
      <li>
                    Today's Tasks
                </li>  
                        

<li> Upcoming</li> 
<li>Completed</li>
<li> Categories</li> 
                
            </ul>
        </aside>
    )
}
export default Sidebar;
