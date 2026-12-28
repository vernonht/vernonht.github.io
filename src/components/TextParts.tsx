import type { RichTextPart } from '../types/portfolio'

interface TextPartsProps {
  parts: RichTextPart[]
}

function TextParts({ parts }: TextPartsProps) {
  return (
    <>
      {parts.map((part, index) => {
        if (part.code) {
          return <code key={index}>{part.text}</code>
        }
        if (part.bold) {
          return <strong key={index}>{part.text}</strong>
        }
        return <span key={index}>{part.text}</span>
      })}
    </>
  )
}

export default TextParts
