/**
 * Renders `text`, underlining the letters of a project's name wherever its
 * spelled-out form appears. `acronym` marks those letters in brackets, such as
 * '[D]iagrammatic [U]ML & [E]R [T]utor'. Without one, the text is unchanged.
 */
const AcronymText = ({ text, acronym }) => {
  if (!acronym) return text

  const phrase = acronym.replace(/[[\]]/g, '')
  const expansion = acronym.split(/(\[[^\]]+\])/).map((part, index) =>
    part.startsWith('[')
      ? <u key={index} className='underline-offset-2'>{part.slice(1, -1)}</u>
      : part
  )

  return text.split(phrase).map((segment, index) => (
    <span key={index}>
      {index > 0 && expansion}
      {segment}
    </span>
  ))
}

export default AcronymText
