import { useState } from 'react'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { prism } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { useTypewriter } from '../hooks/useTypewriter'

function CodeBlock({ language, children }) {
  const [copied, setCopied] = useState(false)
  const copy = () => { navigator.clipboard.writeText(children); setCopied(true); setTimeout(() => setCopied(false), 2000) }
  return (
    <div className="code-block">
      <div className="code-header">
        <span className="code-lang">{language || 'code'}</span>
        <button className="copy-btn" onClick={copy}>{copied ? '✓ copied' : 'copy'}</button>
      </div>
      <SyntaxHighlighter
        language={language || 'text'} style={prism}
        customStyle={{ margin:0, borderRadius:'0 0 10px 10px', background:'#f0ebe2', fontSize:'13px', padding:'14px 16px' }}
        codeTagProps={{ style:{ fontFamily:"'JetBrains Mono',monospace" } }}
      >{children}</SyntaxHighlighter>
    </div>
  )
}

const mdComponents = {
  code({ inline, className, children, ...p }) {
    const m = /language-(\w+)/.exec(className || '')
    return !inline && m
      ? <CodeBlock language={m[1]}>{String(children).replace(/\n$/,'')}</CodeBlock>
      : <code className="inline-code" {...p}>{children}</code>
  },
  p:      ({ children }) => <p className="md-p">{children}</p>,
  ul:     ({ children }) => <ul className="md-ul">{children}</ul>,
  ol:     ({ children }) => <ol className="md-ol">{children}</ol>,
  li:     ({ children }) => <li className="md-li">{children}</li>,
  strong: ({ children }) => <strong className="md-strong">{children}</strong>,
  a:      ({ href, children }) => <a href={href} target="_blank" rel="noopener noreferrer" className="md-link">{children}</a>,
  h1: ({ children }) => <h3 className="md-heading">{children}</h3>,
  h2: ({ children }) => <h3 className="md-heading">{children}</h3>,
  h3: ({ children }) => <h3 className="md-heading">{children}</h3>,
}

export default function Message({ role, content, fresh, error }) {
  const isUser = role === 'user'
  const { displayed, done } = useTypewriter(content, !isUser && !!fresh)

  if (isUser) {
    return (
      <motion.div className="msg-row user"
        initial={{ opacity:0, x:12 }} animate={{ opacity:1, x:0 }}
        transition={{ duration:.28, ease:[.16,1,.3,1] }}
      >
        <div className="bubble-user">{content}</div>
      </motion.div>
    )
  }

  return (
    <motion.div className="msg-row assistant"
      initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }}
      transition={{ duration:.28, ease:[.16,1,.3,1] }}
    >
      <span className="msg-sig">HN.</span>
      <div className={`msg-body ${error ? 'has-error' : ''}`}>
        {done
          ? <ReactMarkdown components={mdComponents}>{content}</ReactMarkdown>
          : <p className="md-p">{displayed}<span className="cursor" /></p>
        }
      </div>
    </motion.div>
  )
}
