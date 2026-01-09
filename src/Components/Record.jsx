import React from 'react'

function Record(Props) {
  return (
    <div>
        <h1>{Props.fname}</h1>
        <h2>{Props.lname}</h2>
        <h2>{Props.age}</h2>
    </div>
  )
}

export default Record