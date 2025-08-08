
import React, {useState} from 'react'
import ListView from './ListView'

const Counter = () => {
  const [count, setCount] = useState(0);
  const [numberList, setNumberList] = useState([]);
  const [isAscending, setIsAscending] = useState(true);

  const Increment = () => {
    setCount(count + 1);
  };

  const Decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const AddToList = () => {
    if (count > 0 && !numberList.some(item => item.number === count)) {
      setNumberList([...numberList, { id: numberList.length + 1, number: count }]);
      setCount(0);
    }
  };

  const Sorting = () => {
    const newSortOrder = !isAscending;
    setIsAscending(newSortOrder);
    
    const sortedList = [...numberList].sort((a, b) => {
      if (newSortOrder) {
        return a.number - b.number; 
      } else {
        return b.number - a.number; 
      }
    });

    setNumberList(sortedList);
  };

  const Reseting = () => {
    setNumberList([]);
  };

  const RemoveItem = (item) => {
    setNumberList(numberList.filter((each) => each.id !== item.id));
  };


  return (
    <div>
    <div>
     <h1 className='text-center text-2xl'>Counter & List App</h1>
     <div className='h-40 w-96 shadow-xl p-4 bg-white text-center'>
        <h1 className=' text-start'>Counter</h1>
        <div className='m-2 flex justify-around items-center'>
            <button onClick={Decrement} className='h-8 w-8 rounded-full border-2 text-lg border-indigo-800'>-</button>
            <p className='text-xl'>{count}</p>
            <button onClick={Increment} className='h-8 w-8  text-xl rounded-full border-2 border-indigo-800'>+</button>
        </div>
        <button  onClick={AddToList} className='h-10 w-80 rounded-md bg-blue-500'>Add to List</button>
     </div>
    </div>
    
    <div className='h-auto mt-8 w-96 shadow-xl p-4 bg-white text-center'>
        <div className='flex justify-around items-center'>
            <h2>Numbers List</h2>
            <div className=''>
                <button onClick={Reseting} className='h-8 w-11 mr-1 border-2 border-red-500'>Reset</button>
                <button onClick={Sorting} className=' h-8 w-10 bg-blue-500'>Sort</button>
            </div>
        </div>
        <ul>
            {numberList.map((eachItem)=><ListView key={eachItem.id} data={eachItem} Remove={RemoveItem}/>)}
        </ul>
        {numberList.length>0 && <div className='text-start p-1 text-blue-800 rounded-md bg-blue-300'>Total Numbers:{numberList.length}</div>}
    </div>

    </div>
  )
}

export default Counter
