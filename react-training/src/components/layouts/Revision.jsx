 
import { Link } from 'react-router-dom'

const RevisionHeader = () => {
  return (
    <div className="flex justify-evenly items-center h-[7vh]" >
        <Link to='/revision/Topic1' className='text-2xl text-blue-500'>First topic  </Link>
    </div>
  )
}

export default RevisionHeader