import React from 'react';
import { useState } from "react";
const ToodoAdd = ({ addTodo }) => {
    const [title, setTitle] = useState("");
    const [detail, setDetail] = useState("");

    const handleAdd = () => {
        console.log("Title:", title);
        console.log("Detail:", detail);
        if (!title || !detail) return;

        const newTodo = {
            id: Date.now(),
            title,
            detail
        };


        console.log("New Todo:", newTodo);
        addTodo(newTodo);
        setTitle("");
        setDetail("");
    };

    return (
        <>
            <div  className="bg-white flex justify-center align-center mt-10">
                <div className="border-2   w-[700px] h-[800px] ">
                    <div className=" bg-[#9395D3] w-[699px] h-[150px] ">
                        <h2 className="text-white font-bold text-[26px] pt-20 pl-25 flex "><span> </span>Add Task
                        </h2>
                    </div>
                    <div className="mt-20 ml-10">
                        <input type='text' placeholder='Title' value={title} name='title' onChange={(e) => setTitle(e.target.value)} className="w-140 h-10 text-[15] border-b-2 border-gray-200 "></input>
                    </div>

                    <div className="mt-10 ml-10">
                        <input type='text' placeholder='Detail' value={detail} name='detail' onChange={(e) => setDetail(e.target.value)} className="w-140 h-10 text-[15]  border-b-2 border-gray-200 "></input>
                    </div>
                    <button onClick={handleAdd} className="mt-15 ml-20 w-130 h-15 bg-[#9395D3] text-white font-bold text-[25] align-center rounded-2xl  ">
                        ADD
                    </button>

                </div>

            </div>















        </>












    )

}


export default ToodoAdd