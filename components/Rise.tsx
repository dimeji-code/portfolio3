import React from 'react'
import Button from './Button'

type Props = {}

const Rise = (props: Props) => {
  return (
    <div className="w-full  bg-[#f4f5f6] shadow-inner ">
        <div className=" flex flex-row justify-center text-5xl font-semibold p-3 border-b border-[#ccc]">
            <h2 className='text-[#263241]'>Rise 360 Course</h2>
        </div>
        {/* onClick={()=> window.open('https://dimeji-code.github.io/Learning-experience-designer/', "_blank")} */}
        <a className="w-full h-[35vh]  p-8 mx-auto max-w-6xl   flex flex-row items-center hover:cursor-pointer " href="https://dimeji-code.github.io/Learning-experience-designer/" target="_blank"     >
            <div className="w-1/2 h-full flex-1/3 flex justify-center items-center">
               <img src="/rise.png"  alt='articulate' className='w-[120px] h-[120px] lg:w-[190px] lg:h-[190px] xl:w-[200px] xl:h-[200px] hover:cursor-pointer rotate hover:scale-y-2'  />
            </div>
        {/* <h2>Hello wordpress</h2> */}
            <div className="w-1/2 flex-3/4 h-full flex flex-col justify-center text-left items-left">
                <h5 className='text-[#263241] text-xl md:text-3xl hover:cursor-pointer'  >Click here to view my course made with Articulate 360<strong> RISE 360</strong>.</h5>
    
            </div>
        </a>
    </div>

  )
}

export default Rise
