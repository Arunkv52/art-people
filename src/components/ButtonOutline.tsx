import { FaAngleRight } from 'react-icons/fa6'
import { Link } from 'react-router'

const ButtonOutline = ({ text = '', link = '' }) => {
  return (
    <>
      <Link to={link}>
        <button className='flex justify-start items-center gap-2 border border-primary py-2 px-5 rounded-[50px] max-w-fit hover:cursor-pointer'>
          {text} <FaAngleRight />
        </button>
      </Link>
    </>
  )
}

export default ButtonOutline
