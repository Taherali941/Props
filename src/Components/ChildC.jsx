import React from 'react'
import { useContext } from 'react'
import { userContext } from '../App'

const ChildC = () => {
  const user = useContext(userContext)
  return (
    <div>
        Child C {user}
    </div>
  )
}

export default ChildC