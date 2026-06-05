import ReactMarkdown from 'react-markdown';

function Document() {
  const text = `
  # LyraQ
    
  这是一个简单的聊天软件。
    
  ### 运行
    
  使用 \`双击运行.bat\` 启动服务器
    
  ### 构建
    
  在 \`app\` 目录下运行 
    
  \`\`\`\`\`\`cmd
  npm install
  npm run build
  \`\`\`\`\`\`
    
  在 \`backend\` 和 \`chat-server\` 目录下运行
    
  \`\`\`\`\`\`cmd
  npm install
  pkg .
  \`\`\`\`\`\`
  `

  return (
    <ReactMarkdown>
      {text}
    </ReactMarkdown>
  )
}

export default Document;