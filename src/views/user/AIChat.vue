<template>
  <div class="ai-chat-page">
    <div class="page-header">
      <h1>AI陪诊助手</h1>
      <p>智能解答您的健康问题</p>
    </div>
    <div class="chat-container">
      <div class="chat-messages" ref="messagesContainer">
        <div v-for="(message, idx) in messages" :key="idx" class="message-item" :class="{ 'user-message': message.role === 'user', 'ai-message': message.role === 'assistant' }">
          <div class="message-avatar">
            <span v-if="message.role === 'user'">👤</span>
            <span v-else>🤖</span>
          </div>
          <div class="message-content">
            <div class="message-text">{{ message.content }}</div>
            <div class="message-time">{{ message.time }}</div>
          </div>
        </div>
        <div v-if="loading" class="ai-typing">
          <div class="message-avatar">
            <span>🤖</span>
          </div>
          <div class="typing-indicator">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
      <div class="chat-input">
        <textarea
          v-model="inputText"
          placeholder="请输入您的问题，例如：'最近总感到头晕怎么办？'"
          @keyup.enter.prevent="sendMessage"
          rows="3"
          ref="inputRef"
        ></textarea>
        <div class="input-actions">
          <el-button type="primary" @click="sendMessage" :loading="loading">发送</el-button>
          <el-button @click="clearChat">清空</el-button>
        </div>
      </div>
      <div class="quick-questions">
        <span class="quick-label">快速问题：</span>
        <el-button
          size="small"
          v-for="q in quickQuestions"
          :key="q"
          @click="inputText = q; sendMessage()"
        >
          {{ q }}
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick } from 'vue'
import { ElMessage } from 'element-plus'

const messages = ref([
  {
    role: 'assistant',
    content: '您好！我是AI陪诊助手，很高兴为您服务。我可以帮您解答健康问题、提供医疗建议、指导您选择合适的医院和科室。请问有什么我可以帮助您的吗？',
    time: getCurrentTime()
  }
])
const inputText = ref('')
const loading = ref(false)
const messagesContainer = ref(null)
const inputRef = ref(null)

const quickQuestions = [
  '最近总感到头晕怎么办？',
  '去医院应该挂哪个科室？',
  '推荐北京的好医院',
  '如何预约陪诊服务'
]

const aiResponses = [
  '理解您的困扰。根据您描述的症状，我建议您可以去神经内科或心内科就诊。如果症状比较严重，请及时就医。',
  '感谢您的咨询。一般来说，这种情况建议您挂相应科室。同时保持良好的作息也很重要。',
  '好的，为您推荐几家优质医院：北京协和医院、中国人民解放军总医院等。您可以通过我们平台预约陪诊服务。',
  '预约陪诊服务非常简单！您可以在我们平台选择医院、服务类型和陪诊师，然后填写就诊信息即可完成预约。',
  '根据您的情况，我建议您先做一些基础检查。如果需要进一步诊断，请咨询专业医生。',
  '您好，您的情况我已经了解。建议您保持良好的生活习惯，有任何不适请及时就医。'
]

function getCurrentTime() {
  const now = new Date()
  return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`
}

async function sendMessage() {
  if (!inputText.value.trim()) {
    ElMessage.warning('请输入内容')
    return
  }

  const userMessage = {
    role: 'user',
    content: inputText.value.trim(),
    time: getCurrentTime()
  }
  messages.value.push(userMessage)
  inputText.value = ''
  loading.value = true

  await scrollToBottom()

  setTimeout(() => {
    const response = aiResponses[Math.floor(Math.random() * aiResponses.length)]
    const aiMessage = {
      role: 'assistant',
      content: response,
      time: getCurrentTime()
    }
    messages.value.push(aiMessage)
    loading.value = false
    scrollToBottom()
  }, 1000)
}

function clearChat() {
  messages.value = [
    {
      role: 'assistant',
      content: '您好！我是AI陪诊助手，很高兴为您服务。我可以帮您解答健康问题、提供医疗建议、指导您选择合适的医院和科室。请问有什么我可以帮助您的吗？',
      time: getCurrentTime()
    }
  ]
}

async function scrollToBottom() {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}
</script>

<style lang="scss" scoped>
.ai-chat-page {
  min-height: calc(100vh - 120px);
  background: #f5f5f5;

  .page-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 40px 20px;
    text-align: center;
    color: #fff;
    h1 {
      font-size: 28px;
      margin-bottom: 10px;
    }
    p {
      font-size: 14px;
      opacity: 0.9;
    }
  }

  .chat-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
  }

  .chat-messages {
    background: #fff;
    border-radius: 16px;
    padding: 20px;
    height: 500px;
    overflow-y: auto;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    margin-bottom: 20px;
  }

  .message-item {
    display: flex;
    margin-bottom: 20px;

    &.user-message {
      flex-direction: row-reverse;

      .message-avatar {
        margin-right: 0;
        margin-left: 15px;
      }

      .message-content {
        align-items: flex-end;
      }

      .message-text {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: #fff;
      }
    }
  }

  .message-avatar {
    font-size: 28px;
    margin-right: 15px;
    flex-shrink: 0;
  }

  .message-content {
    flex: 1;
    max-width: 70%;
  }

  .message-text {
    background: #f5f7fa;
    padding: 12px 16px;
    border-radius: 12px;
    font-size: 15px;
    line-height: 1.6;
    color: #333;
    white-space: pre-wrap;
    word-break: break-word;
  }

  .message-time {
    font-size: 12px;
    color: #999;
    margin-top: 5px;
  }

  .ai-typing {
    display: flex;
    align-items: center;
  }

  .typing-indicator {
    display: flex;
    gap: 4px;
    padding: 12px 16px;
    background: #f5f7fa;
    border-radius: 12px;

    span {
      width: 8px;
      height: 8px;
      background: #667eea;
      border-radius: 50%;
      animation: typing 1s infinite ease-in-out;

      &:nth-child(2) {
        animation-delay: 0.2s;
      }

      &:nth-child(3) {
        animation-delay: 0.4s;
      }
    }
  }

  .chat-input {
    background: #fff;
    border-radius: 16px;
    padding: 20px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    margin-bottom: 15px;

    textarea {
      width: 100%;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 12px;
      font-size: 14px;
      resize: none;
      outline: none;
      transition: border-color 0.3s;
      font-family: inherit;

      &:focus {
        border-color: #667eea;
      }
    }

    .input-actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 10px;
    }
  }

  .quick-questions {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;

    .quick-label {
      color: #666;
      font-size: 14px;
    }
  }
}

@keyframes typing {
  0%, 60%, 100% {
    transform: translateY(0);
  }
  30% {
    transform: translateY(-8px);
  }
}
</style>