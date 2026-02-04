import React from 'react'
import { useForm } from 'react-hook-form'

export default function App() {
  const [store, setStore] = React.useState([])
  const [filter, setFilter] = React.useState([])

  const {register, handleSubmit, reset} = useForm()


  React.useEffect(()=> {
    const getStore = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products")
        if(!res.ok) {
          throw new Error("Gagal Mengambil data")
        }

        const data = await res.json()
        setStore(data)
        setFilter(data)
        
      } catch (error) {
        console.log("error", error)
        
      }

    }

    getStore()
  },[])

  const onSubmit = (fromData) => {
    const keyword = fromData.data.toLowerCase()

    if(keyword === "") {
      setFilter(store)
      return
    }

    const result = store.filter((item) => (
      item.title.toLowerCase().includes(keyword)
    ))

    setFilter(result)
  }

  const handleReset = () => {
    reset()
    setFilter(store)
  }
  return (
    <div>
      <div className='flex justify-center items-center pt-8'>
        <form onSubmit={handleSubmit(onSubmit)} className='flex items-center gap-4'>
          <input  {...register("data")}className='border p-2 rounded-lg' type="text" />
          <button className='border p-2 rounded-lg hover:bg-gray-300 cursor-pointer'>Search</button>
          <button onClick={handleReset} className='border p-2 rounded-lg hover:bg-gray-300 cursor-pointer'>reset</button>

        </form>
      </div>
      <div className='grid grid-cols-4 gap-8 py-10 px-20'>

        
        
        {filter.map((item) => (
          <div key={item.id} className='grid bg-gray-100 duration-300 p-2.5 rounded-2xl hover:scale-105 hover:shadow-lg'>
            <div>

            <img src={item.image} className='w-full h-full' alt={item.title} />
            </div>
            <span>{item.category}</span>
            <span>{item.price}</span>
            <span>{item.title}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
