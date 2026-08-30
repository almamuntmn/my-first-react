import React from 'react';

interface TaskPropType {
    name: string
    isDone: boolean
}

const Task = ({name, isDone}: TaskPropType) => {
//    if(isDone === true){
//         return <li>Completed: {name}</li>
//     }
   return isDone && <li>Completed: {name}</li>
};



export default Task;