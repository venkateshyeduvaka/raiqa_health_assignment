import React from 'react'

const ListView = (prps) => {
    const {data,Remove}=prps
  return (
    <li className='flex m-1 rounded-md bg-blue-200'>
        <div className='h-10 w-80 text-start p-1 text-lg'>{data.number}</div>
        <button onClick={()=>Remove(data)} className='h-8 w-8 rounded-sm'>X</button>
    </li>
  )
}

export default ListView
