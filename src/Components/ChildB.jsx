import React from 'react'
import ChildC from './ChildC'
import { useContext } from 'react'
import { userContext } from '../App'

const ChildB = () => {
  const user = useContext(userContext)
  return (
    <div>
        {user}
        <ChildC />
    </div>
  )
}

export default ChildB