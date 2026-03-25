// DOM elements
const messagesContainer = document.getElementById('messages');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const clearButton = document.getElementById('clearButton');
const suggestionChips = document.querySelectorAll('.chip');

// State
let isProcessing = false;

// Initialize
addSystemMessage('👋 Hello! I\'m your multi-tool AI agent. I can help with calculations, web searches, and answer questions about the ingested documents. What would you like to know?');

// Event listeners
sendButton.addEventListener('click', sendMessage);
clearButton.addEventListener('click', clearHistory);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !isProcessing) {
        sendMessage();
    }
});

suggestionChips.forEach(chip => {
    chip.addEventListener('click', () => {
        const message = chip.getAttribute('data-message');
        messageInput.value = message;
        sendMessage();
    });
});

// Functions
async function sendMessage() {
    const message = messageInput.value.trim();

    if (!message || isProcessing) return;

    // Add user message
    addMessage(message, 'user');
    messageInput.value = '';

    // Disable input
    isProcessing = true;
    sendButton.disabled = true;
    messageInput.disabled = true;

    // Show typing indicator
    const typingIndicator = addTypingIndicator();

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message }),
        });

        if (!response.ok) {
            throw new Error('Failed to get response from server');
        }

        const data = await response.json();

        // Remove typing indicator
        typingIndicator.remove();

        // Add assistant response
        addMessage(data.response, 'assistant');
    } catch (error) {
        console.error('Error:', error);
        typingIndicator.remove();
        addMessage('Sorry, there was an error processing your message. Please try again.', 'error');
    } finally {
        isProcessing = false;
        sendButton.disabled = false;
        messageInput.disabled = false;
        messageInput.focus();
    }
}

async function clearHistory() {
    if (!confirm('Are you sure you want to clear the conversation history?')) {
        return;
    }

    try {
        const response = await fetch('/api/clear', {
            method: 'POST',
        });

        if (response.ok) {
            // Clear messages
            messagesContainer.innerHTML = '';
            addSystemMessage('Conversation history cleared. Starting fresh!');
        } else {
            throw new Error('Failed to clear history');
        }
    } catch (error) {
        console.error('Error:', error);
        addMessage('Failed to clear history. Please try again.', 'error');
    }
}

function addMessage(text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = text;
    messagesContainer.appendChild(messageDiv);
    scrollToBottom();
    return messageDiv;
}

function addSystemMessage(text) {
    return addMessage(text, 'system');
}

function addTypingIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'typing-indicator';
    indicator.innerHTML = '<span></span><span></span><span></span>';
    messagesContainer.appendChild(indicator);
    scrollToBottom();
    return indicator;
}

function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Auto-focus input on load
messageInput.focus();
