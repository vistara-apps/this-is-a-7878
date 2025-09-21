import React from 'react'

const Card = ({ children, className = '', variant = 'default', ...props }) => {
  const baseClasses = 'bg-surface rounded-lg transition-all duration-200'
  
  const variants = {
    default: 'border border-gray-200 shadow-card',
    outline: 'border-2 border-gray-200'
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card