import React from 'react'
import Grand from './Grand';
function Child(props) {
    const{name,age}=props.std;
  return (
    <>
   
    <Grand std={props.std}/>
    </>
  )
}

export default Child