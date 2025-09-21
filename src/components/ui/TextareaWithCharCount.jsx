import React from 'react'

const TextareaWithCharCount = ({ 
  value, 
  maxLength, 
  className = '', 
  ...props 
}) => {
  const charCount = value?.length || 0
  const isNearLimit = charCount > (maxLength * 0.8)
  const isAtLimit = charCount >= maxLength
  
  return (
    <div className={className}>
      <textarea
        value={value}
        className={`
          w-full px-3 py-2 border border-gray-300 rounded-md resize-none
          focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent
          transition-colors duration-200
          ${isAtLimit ? 'border-red-500' : ''}
        `}
        {...props}
      />
      {maxLength && (
        <div className="flex justify-end mt-1">
          <span 
            className={`text-caption ${
              isAtLimit ? 'text-red-600' : 
              isNearLimit ? 'text-yellow-600' : 
              'text-text-secondary'
            }`}
          >
            {charCount}/{maxLength}
          </span>
        </div>
      )}
    </div>
  )
}

export default TextareaWithCharCount