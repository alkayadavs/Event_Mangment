import React from 'react'

export default function Button(props) {
    const {children, placeholder, className, type='button',o}=props
  return (
    <div>
        <button type = {type} className= {className} onClick = {onclick}>{children}</button>
      
    </div>
  )
}
