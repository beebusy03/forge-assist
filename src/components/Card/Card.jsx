
const Card = ({children}) => {
  return (
    <div 
    className="flex 
    justify-items-start
    items-center 
    border border-solid 
    border-red-500 
    rounded-sm p-2 
    text-white hover:scale-103 duration-300 cursor-pointer">
      {children}
    </div>
  )
}

export default Card
