import React from 'react'

function Grand(props) {
    const{name,age}=props.std;
  return (
   <>
    <h2>Grand Child</h2>
      <h3>{name}</h3>
      <h3>{age}</h3>
   </>
  )
}

export default Grand