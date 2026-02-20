import React from 'react';
const ToodoCompleted = ({ completed }) => {
    return (
        <>
            <div className="bg-white    flex justify-center align-center">
                <div className="border-2  w-[700px] h-[800px]  mt-4">
                    <div className=" bg-[#9395D3] w-[699px] h-[150px]">
                        <h2 className="text-white font-bold text-[26px] pt-20 pl-25 flex "><span> </span>Completed Task
                        </h2>
                    </div>
                    {completed && completed.map((todo) => {
                        return (
                            <div key={todo.id} className="bg-white ml-3  w-[670px] h-[90px]  mt-5  rounded-2xl shadow-[0_7px_15px_gray]">
                                <span className=" block text-[#9395D3] text-[17px] pt-[20px] font-bold ml-[20px] ">  {todo.title}</span>
                                <span className=" block text-black text-[14px] mt-2 ml-[20px] ">{todo.detail}</span>
                            </div>
                        )
                    })}



                </div>

            </div>



        </>



    )



}
export default ToodoCompleted