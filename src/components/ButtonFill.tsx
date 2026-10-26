import { FaAngleRight } from 'react-icons/fa6'
import { Link } from 'react-router'

const ButtonFill = ({ text = '', link = '' }) => {
  return (
    <>
      <Link to={link}>
        <button className='flex justify-start items-center gap-2 bg-primary text-white py-2 px-5 rounded-[50px] max-w-fit hover:cursor-pointer'>
          {text} <FaAngleRight />
        </button>
      </Link>
    </>
  )
}

export default ButtonFill
