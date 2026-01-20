import { useState } from 'react';
const App = () => {

  const [title, setTitle] = useState("")
  const [detail, setDetail] = useState("")

  const [task, setTask] = useState([])
  const submitHandler = (e) =>{
    e.preventDefault();
    
    const copyTask  = [...task];
    copyTask.push({title, detail}); 
    setTask(copyTask);

    setTitle("");
    setDetail("");
  }

  const deleteNote = (idx) =>{
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  }

  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form 
      onSubmit={(e) => {submitHandler(e)}}
      className='flex lg:w-1/2 gap-4 p-10 flex-col items-start'>
        <h1 className='text-4xl mb-2 font-bold'>Add Notes</h1>

        {/* First input */}
          <input 
        type="text" 
        placeholder='Enter notes heading'
        className='px-5 w-full font-medium py-2 border-2 outline-none rounded'
        value={title}
        onChange={(e) => {setTitle(e.target.value)}}
         />
        
        {/* Detailed input  */}
        <textarea
         type="text"
        className='px-5 w-full font-medium h-32 py-2 flex items-start flex-row border-2 outline-none rounded'
        value={detail}
        onChange={(e) => {setDetail(e.target.value)}}
         placeholder='Write details'/>

         <button className='bg-white active:scale-95 w-full text-black px-5 py-2 rounded outline-none font-medium'>Add Notes</button>
      </form>

      <div className='lg:w-1/2 lg:border-l-2 p-10'>
      <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto'>
          {
            task.map(function(elem, idx){
              return <div idx={idx} className='flex justify-between flex-col items-start h-52 w-40 rounded-2xl text-black py-10 pb-4 px-4 bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")] bg-cover bg-center'>
                
                <div>
                  <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
                <p className='mt-4 leading-tight font-medium text-gray-500'>{elem.detail}</p>
                </div>
                <button
                onClick={() => {deleteNote(idx)}}
                 className='w-full cursor-pointer active:scale-95 bg-red-600 py-1 text-xs rounded font-bold text-white'>delete note</button>
              </div>
            })
          }
        </div>
      </div>
    </div>
  )
}

export default App
