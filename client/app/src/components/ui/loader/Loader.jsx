import React from 'react'
import {motion} from 'framer-motion'

const Loader = () => {
  return (
    <motion.div 
    className='w-5 h-5 border-4 border-gray-300 border-t-indigo-500 rounded-full'
    animate={{rotate:360}}
    transition={{
        repeat:Infinity,
        duration:1,
        ease:"linear"
    }}
    />
  )
}

export default Loader