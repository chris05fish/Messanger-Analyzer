// Load saved API key when popup opens
document.addEventListener('DOMContentLoaded', () => {
    chrome.storage.local.get(['openai_api_key'], (result) => {
        if (result.openai_api_key) {
            document.getElementById('apiKey').value = result.openai_api_key;
        }
    });
});

// Save API key when it changes
document.getElementById('apiKey').addEventListener('change', (e) => {
    chrome.storage.local.set({ openai_api_key: e.target.value });
});

// Analyze button click handler
document.getElementById('analyzeBtn').addEventListener('click', analyzeMessages);

async function analyzeMessages() {
    const apiKey = document.getElementById('apiKey').value.trim();
    const messageText = document.getElementById('messageText').value.trim();

    if (!apiKey) {
        showError('Please enter your OpenAI API key first.');
        return;
    }

    if (!messageText) {
        showError('Please paste some messages to analyze.');
        return;
    }

    showLoading();

    try {
        const analysis = await callOpenAI(apiKey, messageText);
        displayResults(analysis);
    } catch (error) {
        console.error('Error:', error);
        let errorMessage = 'Failed to analyze messages. ';
        
        if (error.message.includes('401')) {
            errorMessage += 'Invalid API key. Please check your OpenAI API key.';
        } else if (error.message.includes('429')) {
            errorMessage += 'Rate limit exceeded. Please wait and try again.';
        } else if (error.message.includes('quota')) {
            errorMessage += 'You have exceeded your OpenAI quota. Please check your billing.';
        } else {
            errorMessage += error.message;
        }
        
        showError(errorMessage);
    }
}

async function callOpenAI(apiKey, messageText) {
    const prompt = `Analyze the following conversation and provide a structured response in JSON format:

CONVERSATION:
${messageText}

Please provide your analysis in this exact JSON structure:
{
    "summary": "Brief summary of the conversation",
    "qa_pairs": [
        {
            "question": "Question from the conversation",
            "answer": "Corresponding answer"
        }
    ],
    "priority_analysis": [
        {
            "message": "Message content",
            "priority": "high|medium|low",
            "reason": "Why this priority level"
        }
    ],
    "suggested_replies": [
        {
            "context": "What this reply addresses",
            "reply": "Suggested response text"
        }
    ]
}

Guidelines:
- Extract clear question-answer pairs
- Prioritize messages needing urgent responses as "high"
- Mark informational messages as "low" 
- Generate helpful, professional reply suggestions
- Be concise but thorough`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'gpt-3.5-turbo',
            messages: [
                {
                    role: 'system',
                    content: 'You are an expert at analyzing conversations and extracting key information. Always respond with valid JSON only.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.3,
            max_tokens: 2000
        })
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`API error ${response.status}: ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    
    try {
        return JSON.parse(content);
    } catch (e) {
        console.error('Failed to parse JSON:', content);
        throw new Error('Invalid response format from AI');
    }
}

function displayResults(analysis) {
    // Display summary
    document.getElementById('summary').textContent = analysis.summary;

    // Display Q&A pairs
    const qaSection = document.getElementById('qaSection');
    qaSection.innerHTML = '';
    
    if (analysis.qa_pairs && analysis.qa_pairs.length > 0) {
        analysis.qa_pairs.forEach(qa => {
            const qaDiv = document.createElement('div');
            qaDiv.className = 'qa-pair';
            qaDiv.innerHTML = `
                <div class="question">Q: ${escapeHtml(qa.question)}</div>
                <div class="answer">A: ${escapeHtml(qa.answer)}</div>
            `;
            qaSection.appendChild(qaDiv);
        });
    } else {
        qaSection.innerHTML = '<p style="color: #666; font-size: 0.9rem;">No Q&A pairs found.</p>';
    }

    // Display priority analysis
    const prioritySection = document.getElementById('prioritySection');
    prioritySection.innerHTML = '';
    
    if (analysis.priority_analysis && analysis.priority_analysis.length > 0) {
        analysis.priority_analysis.forEach(item => {
            const priorityDiv = document.createElement('div');
            priorityDiv.className = `priority-item priority-${item.priority}`;
            priorityDiv.innerHTML = `
                <div class="priority-badge badge-${item.priority}">${item.priority.toUpperCase()}</div>
                <div style="flex: 1;">
                    <div style="font-weight: 600; margin-bottom: 3px; font-size: 0.9rem;">${escapeHtml(item.message)}</div>
                    <div style="color: #666; font-size: 0.8rem;">${escapeHtml(item.reason)}</div>
                </div>
            `;
            prioritySection.appendChild(priorityDiv);
        });
    } else {
        prioritySection.innerHTML = '<p style="color: #666; font-size: 0.9rem;">No priority analysis available.</p>';
    }

    // Display suggested replies
    const repliesSection = document.getElementById('repliesSection');
    repliesSection.innerHTML = '';
    
    if (analysis.suggested_replies && analysis.suggested_replies.length > 0) {
        analysis.suggested_replies.forEach((reply, index) => {
            const replyDiv = document.createElement('div');
            replyDiv.className = 'suggested-reply';
            replyDiv.innerHTML = `
                <div style="font-weight: 600; margin-bottom: 8px; color: #333; font-size: 0.9rem;">
                    ${escapeHtml(reply.context)}
                </div>
                <div style="margin-bottom: 8px; font-size: 0.85rem;">
                    ${escapeHtml(reply.reply)}
                </div>
                <button class="copy-button" data-reply="${index}">
                    📋 Copy Reply
                </button>
            `;
            repliesSection.appendChild(replyDiv);
        });

        // Add click handlers to copy buttons
        document.querySelectorAll('.copy-button').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = e.target.getAttribute('data-reply');
                const replyText = analysis.suggested_replies[index].reply;
                copyToClipboard(replyText, e.target);
            });
        });
    } else {
        repliesSection.innerHTML = '<p style="color: #666; font-size: 0.9rem;">No reply suggestions generated.</p>';
    }

    hideLoading();
    document.getElementById('results').style.display = 'block';
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function copyToClipboard(text, button) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.textContent;
        button.textContent = '✓ Copied!';
        button.style.background = '#218838';
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '#28a745';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        alert('Failed to copy to clipboard');
    });
}

function showLoading() {
    document.getElementById('loading').style.display = 'block';
    document.getElementById('results').style.display = 'none';
    const existingError = document.querySelector('.error');
    if (existingError) {
        existingError.remove();
    }
}

function hideLoading() {
    document.getElementById('loading').style.display = 'none';
}

function showError(message) {
    hideLoading();
    const existingError = document.querySelector('.error');
    if (existingError) {
        existingError.remove();
    }
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    errorDiv.textContent = message;
    
    const inputSection = document.querySelector('.input-section');
    inputSection.insertBefore(errorDiv, inputSection.firstChild);
}
