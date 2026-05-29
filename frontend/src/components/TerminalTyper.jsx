import { useEffect, useRef, useState } from 'react'

const CURSOR = '█'

export default function TerminalTyper({
  lines = [],
  speed = 40,
  lineDelay = 500,
  className = '',
  onComplete,
}) {
  const [displayed, setDisplayed] = useState([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [showCursor, setShowCursor] = useState(true)
  const timeoutRef = useRef(null)

  // Blinking cursor
  useEffect(() => {
    const id = setInterval(() => setShowCursor(v => !v), 530)
    return () => clearInterval(id)
  }, [])

  // Typing effect
  useEffect(() => {
    if (currentLine >= lines.length) {
      onComplete?.()
      return
    }

    const line = lines[currentLine]

    if (currentChar < line.length) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(prev => {
          const next = [...prev]
          if (!next[currentLine]) next[currentLine] = { text: '', prefix: line.prefix || '', type: line.type || 'output' }
          next[currentLine] = { ...next[currentLine], text: line.text.slice(0, currentChar + 1) }
          return next
        })
        setCurrentChar(c => c + 1)
      }, speed + Math.random() * 20)
    } else {
      timeoutRef.current = setTimeout(() => {
        setCurrentLine(l => l + 1)
        setCurrentChar(0)
      }, lineDelay)
    }

    return () => clearTimeout(timeoutRef.current)
  }, [currentLine, currentChar, lines, speed, lineDelay])

  return (
    <div className={`terminal-typer ${className}`} aria-label="Terminal output" role="log">
      <div className="terminal-header">
        <div className="terminal-dots">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <span className="terminal-title mono">hexguard@research:~</span>
      </div>
      <div className="terminal-body">
        {displayed.map((line, i) => (
          <div key={i} className={`terminal-line terminal-line--${line.type}`}>
            {line.prefix && <span className="terminal-prefix">{line.prefix}</span>}
            <span className="terminal-text">{line.text}</span>
            {i === currentLine - 1 && currentLine < lines.length && showCursor && (
              <span className="terminal-cursor" aria-hidden="true">{CURSOR}</span>
            )}
            {i === displayed.length - 1 && currentLine >= lines.length && showCursor && (
              <span className="terminal-cursor" aria-hidden="true">{CURSOR}</span>
            )}
          </div>
        ))}
        {currentLine < lines.length && displayed.length === currentLine && (
          <div className={`terminal-line terminal-line--${lines[currentLine]?.type || 'output'}`}>
            {lines[currentLine]?.prefix && (
              <span className="terminal-prefix">{lines[currentLine].prefix}</span>
            )}
            {showCursor && <span className="terminal-cursor" aria-hidden="true">{CURSOR}</span>}
          </div>
        )}
      </div>
    </div>
  )
}
