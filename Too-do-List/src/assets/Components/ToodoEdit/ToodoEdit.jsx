import React from 'react';
import { useState } from "react";
import { useEffect } from "react";

const ToodoEdit = ({ editTodo, updateTodo, setPage }) => {

    const [title, setTitle] = useState("");
    const [detail, setDetail] = useState("");
    useEffect(() => {
        if (editTodo) {
            setTitle(editTodo.title);
            setDetail(editTodo.detail);
        }
    }, [editTodo]);
    const handleUpdate = () => {
        if (!editTodo) return;
        updateTodo({
            ...editTodo,
            title,
            detail
        });
    };
    const handleCancel = () => {
        setPage("todo");   
    };
    return (
        <>
            <div className="bg-white    flex justify-center align-center">
                <div className="border-2   w-[700px] h-[800px]  mt-4">
                    <div className=" bg-[#9395D3] w-[699px] h-[150px]">
                        <h2 className="text-white font-bold text-[26px] pt-20 pl-25 flex "><span> </span>Edit Task
                        </h2>
                    </div>
                    <div className="mt-20 ml-10">
                        <input type='text' placeholder='Title' value={title} onChange={(e) => setTitle(e.target.value)} className="w-140 h-10 text-[15] border-b-2 border-gray-200"></input>
                    </div>

                    <div className="mt-10 ml-10">
                        <input type='text' placeholder='Detail' value={detail} onChange={(e) => setDetail(e.target.value)} className="w-140 h-10 text-[15] border-b-2 border-gray-200"></input>
                    </div>
                    <div className="flex">
                        <button onClick={handleUpdate} className="mt-15 ml-20 w-60 h-15 bg-[#9395D3] text-white  align-center rounded-2xl  ">
                            Update
                        </button>
                        <button onClick={handleCancel} className="mt-15 ml-20 w-60 h-15 bg-[#9395D3] text-white  align-center rounded-2xl  ">
                            Cancel
                        </button>
                    </div>






                </div>

            </div>















        </>












    )



}
export default ToodoEdit