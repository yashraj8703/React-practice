import React from 'react'

const Member = ({memberObj}) => {
  return (
    <div>
        <h3>{memberObj.name}</h3>
        <h4>{memberObj.role}</h4>
    </div>
  )
}

export default Member