import React from 'react';
import { useState } from "react";
import { PiCalendarBold } from "react-icons/pi";
import { MdOutlineDensitySmall } from "react-icons/md";
import { TiTick } from "react-icons/ti";
import { BsPencil } from "react-icons/bs";
import { RiDeleteBin5Line } from "react-icons/ri";
import { SiTicktick } from "react-icons/si";
const ToodoPage = ({ todos, deleteTodo, completeTodo, addTodo, editTodo }) => {
    const handleAddBlank = () => {
        const newTodo = {
            id: Date.now(),
            title: "New Todo",
            detail: "Todo details..."
        };

        addTodo(newTodo);
    };

    return (
        <>
            <div className="bg-white    flex justify-center align-center z-1000" >
                <div className="bg-[#D6D7EF] z-50 w-[700px] h-[1300px]  mt-4">
                    <div className=" bg-[#9395D3] w-[699px] h-[150px]">
                        <h2 className="text-white font-bold text-[26px] pt-20 pl-4 flex ">TODO APP <span className="text-[40px] ml-[500px]"><PiCalendarBold /></span>
                        </h2>
                    </div>
                    <div className="bg-[#FFFFFF]  w-[700px] h-[90px] ">
                        <div className="flex">
                            <MdOutlineDensitySmall className=" text-[25px] mt-[30px] text-[#9395D3] ml-[150px]" />
                            <TiTick className=" text-[35px] mt-[30px] text-[#9395D3] ml-[300px]" />
                        </div>
                        <div className="flex">
                            <span className=" text-[16px]   text-[#9395D3] ml-[150px]">All</span>
                            <span className=" text-[16px]   text-[#9395D3] ml-[280px]">Completed</span>
                        </div>
                    </div>
                    {todos.map(todo => (
                        <div key={todo.id} className="bg-[#D6D7EF]  p-4 rounded shadow z-10">
                            <div className="bg-white ml-3 z-1 w-[670px] h-[90px]  mt-5  rounded-2xl shadow-[0_7px_15px_gray]">
                                <span className=" block text-[#9395D3] text-[17px] pt-[20px] font-bold ml-[20px] ">  {todo.title}</span>
                                <div className="flex">
                                    <button onClick={() => editTodo(todo)} className="text-[20px] text-[#9395D3] ml-[530px]"><BsPencil /></button>
                                    <button onClick={() => deleteTodo(todo)} className="text-[20px] text-[#9395D3] ml-[18px]"><RiDeleteBin5Line /></button>
                                    <button onClick={() => completeTodo(todo)} className="text-[20px] text-[#9395D3] ml-[18px]"><SiTicktick /></button>
                                </div>
                                <span className=" block text-black text-[14px]  ml-[20px] ">  {todo.detail}</span>
                            </div>
                        </div>
                    ))}
                    <button onClick={handleAddBlank} className=" bg-[#9395D3] text-white text-[30px] shadow-[0_7px_10px_gray] w-[90px] h-[90px] mt-30 ml-135 rounded-full">+</button>

                </div>
            </div>



        </>












    )



}
export default ToodoPage