# 🤖 Message Analyzer

**AI-powered conversation analysis for faster, smarter communication management.**

Transform chaotic message threads into actionable insights with instant summaries, Q&A extraction, priority ranking, and smart reply suggestions.

[![Chrome Web Store](https://img.shields.io/badge/Chrome-Available-green?logo=google-chrome)](https://chrome.google.com/webstore)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![HuggingFace](https://img.shields.io/badge/🤗-HuggingFace-yellow)](https://huggingface.co/spaces/chris05fish/message-analyzer-api)

---

https://chromewebstore.google.com/detail/message-analyzer/beaniagjnffhflmfpogajnbnckggajbk?authuser=0&hl=en&pli=1

## ✨ Features

### 📋 **Instant Summaries**
Get the key points from long conversation threads in seconds. Perfect for quickly understanding what happened while you were away.

### ❓ **Q&A Extraction**
Automatically identifies questions and their corresponding answers. Never miss an important question buried in a long thread.

### ⚡ **Priority Ranking**
Smart analysis of message urgency:
- **High**: Requires immediate attention
- **Medium**: Important but not urgent
- **Low**: Informational only

### 💬 **Smart Reply Suggestions**
AI-generated response suggestions you can copy and customize. Save time while maintaining professionalism.

---

## 🎯 Use Cases

- **Airbnb Hosts**: Manage guest communications efficiently
- **Customer Service**: Process support tickets faster
- **Sales Teams**: Track and respond to leads quickly
- **Community Managers**: Stay on top of Slack/Discord discussions
- **Anyone**: Who deals with high-volume messaging

---

## 🚀 Quick Start

### Two Versions Available

#### 🆓 **Message Analyzer Free**
- ✅ Zero setup required
- ✅ No API key needed
- ✅ Completely free forever
- ✅ Good AI quality (Phi-3.5/Llama)
- ⏱️ ~10-20 seconds per analysis

**[Install Free Version →](https://chrome.google.com/webstore)**

#### ⚡ **Message Analyzer Pro**
- ✅ Lightning fast (~2-3 seconds)
- ✅ Best AI quality (GPT-3.5/4)
- ✅ Bring your own OpenAI API key
- ✅ Advanced features
- 💰 ~$0.002 per analysis (you pay OpenAI directly)

**[Install Pro Version →](https://chrome.google.com/webstore)**

---

## 📦 Installation

### Chrome Extension (Recommended)

1. Visit the Chrome Web Store
2. Click "Add to Chrome"
3. That's it! Click the extension icon to start

### Local Development

```bash
# Clone the repository
git clone https://github.com/YOUR-USERNAME/message-analyzer.git
cd message-analyzer

# Load unpacked extension in Chrome
# 1. Go to chrome://extensions/
# 2. Enable "Developer mode"
# 3. Click "Load unpacked"
# 4. Select the extension folder
```

---

## 🛠️ Tech Stack

### Frontend (Chrome Extension)
- **Vanilla JavaScript** - Fast and lightweight
- **Chrome Extension API** - Native browser integration
- **Responsive UI** - Clean, modern interface

### Backend (Free Version)
- **FastAPI** - High-performance Python API
- **Transformers** - Hugging Face model integration
- **PyTorch** - ML inference
- **Hosted on**: Hugging Face Spaces

### AI Models
- **Free Version**: Microsoft Phi-3.5 Mini / Meta Llama 3.2
- **Pro Version**: OpenAI GPT-3.5-turbo / GPT-4

---

## 🏗️ Project Structure

```
message-analyzer/
├── manifest.json          # Chrome extension config
├── popup.html            # Main UI
├── popup.js              # Frontend logic
├── background.js         # Service worker
├── onboarding.html       # First-time setup wizard
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── api/                  # Backend (optional)
    ├── app.py           # FastAPI server
    └── requirements.txt  # Python dependencies
```

---

## 🔧 Configuration

### Pro Version Setup

1. Get your OpenAI API key from [platform.openai.com](https://platform.openai.com/api-keys)
2. Click the extension icon
3. Enter your API key (stored locally, never shared)
4. Start analyzing!

### Free Version Setup

No setup needed! Just install and use.

---

## 🌐 API Documentation

### Endpoint: `/analyze`

**Request:**
```json
POST https://chris05fish-message-analyzer-api.hf.space/analyze
Content-Type: application/json

{
  "messages": "Your conversation text here..."
}
```

**Response:**
```json
{
  "summary": "Brief conversation summary",
  "qa_pairs": [
    {
      "question": "Extracted question",
      "answer": "Corresponding answer"
    }
  ],
  "priority_analysis": [
    {
      "message": "Message content",
      "priority": "high|medium|low",
      "reason": "Why this priority"
    }
  ],
  "suggested_replies": [
    {
      "context": "What this addresses",
      "reply": "Suggested response text"
    }
  ]
}
```

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Areas for Contribution
- 🐛 Bug fixes
- ✨ New features
- 📝 Documentation improvements
- 🌍 Internationalization
- 🎨 UI/UX enhancements
- 🧪 Test coverage

---

## 📊 Performance

| Metric | Free Version | Pro Version |
|--------|-------------|-------------|
| **Setup Time** | 0 seconds | ~2 minutes |
| **First Use** | ~30s (cold start) | ~2-3 seconds |
| **Subsequent Uses** | ~10-20 seconds | ~2-3 seconds |
| **Cost per Analysis** | $0 | ~$0.002 |
| **Quality** | Good | Excellent |

---

## 🔒 Privacy & Security

### Data Handling
- **API Keys**: Stored locally in your browser only
- **Messages**: Sent directly to AI provider (OpenAI or our server)
- **No Tracking**: Zero analytics, no data collection
- **No Storage**: We don't store your conversations

### Security
- All API calls use HTTPS encryption
- Chrome's secure storage for API keys
- Open source - audit the code yourself
- No third-party trackers

**[Read Full Privacy Policy →](https://yourwebsite.com/privacy)**

---

## 📈 Roadmap

### Version 2.0 (In Progress)
- [x] Free version with no API key required
- [x] Step-by-step onboarding wizard
- [x] Better error handling
- [ ] Dark mode support
- [ ] Export analysis to PDF/CSV

### Version 3.0 (Planned)
- [ ] Multi-language support
- [ ] Browser action to analyze selected text
- [ ] Integration with Gmail, Slack, Discord
- [ ] Custom AI model training
- [ ] Team collaboration features
- [ ] Analytics dashboard

### Future Ideas
- Mobile app version
- Slack/Discord bots
- API for third-party integrations
- Browser extension for Firefox, Edge, Safari

**[Vote on Features →](https://github.com/YOUR-USERNAME/message-analyzer/discussions)**

---

## 🐛 Known Issues

- First request on free version can take 30-60 seconds (cold start)
- Very long conversations (>2000 words) may be truncated
- JSON parsing occasionally fails with complex conversations

**[Report a Bug →](https://github.com/YOUR-USERNAME/message-analyzer/issues)**

---

## 💬 Support

- **Documentation**: [View Wiki](https://github.com/YOUR-USERNAME/message-analyzer/wiki)
- **Discord Community**: [Join Server](https://discord.gg/YOUR-SERVER)
- **Email**: support@yourwebsite.com
- **Issues**: [GitHub Issues](https://github.com/YOUR-USERNAME/message-analyzer/issues)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **OpenAI** for GPT models
- **Hugging Face** for hosting and Transformers library
- **Microsoft** for Phi-3.5 model
- **Meta** for Llama models
- **Chrome Extensions Community** for tutorials and support

---

## 📊 Stats

![GitHub stars](https://img.shields.io/github/stars/YOUR-USERNAME/message-analyzer?style=social)
![GitHub forks](https://img.shields.io/github/forks/YOUR-USERNAME/message-analyzer?style=social)
![GitHub issues](https://img.shields.io/github/issues/YOUR-USERNAME/message-analyzer)
![GitHub pull requests](https://img.shields.io/github/issues-pr/YOUR-USERNAME/message-analyzer)

---

## 🌟 Star History

If this project helped you, please consider giving it a ⭐!

[![Star History Chart](https://api.star-history.com/svg?repos=YOUR-USERNAME/message-analyzer&type=Date)](https://star-history.com/#YOUR-USERNAME/message-analyzer&Date)

---

## 📱 Screenshots

### Main Interface
![Main UI](screenshots/main-interface.png)

### Analysis Results
![Results](screenshots/analysis-results.png)

### Onboarding Wizard
![Onboarding](screenshots/onboarding.png)

---

## 💡 Tips & Tricks

### Best Practices
1. **Paste complete conversations** - Include context for better analysis
2. **Use descriptive text** - More info = better AI understanding
3. **Review suggestions** - AI helps, but you make final decisions
4. **Pin the tab** - Keep analyzer open for quick access

### Power User Tips
- Keyboard shortcut: `Ctrl+Shift+A` (customize in chrome://extensions/shortcuts)
- Right-click selected text → "Analyze with Message Analyzer" (coming soon)
- Use templates for common scenarios (feature request)

---

## 🎥 Video Tutorial

[![Watch Tutorial](https://img.youtube.com/vi/YOUR-VIDEO-ID/0.jpg)](https://www.youtube.com/watch?v=YOUR-VIDEO-ID)

**Coming Soon!** Subscribe to be notified.

---

## 🔗 Links

- **Website**: [messageanalyzer.io](https://messageanalyzer.io)
- **Chrome Web Store**: [Install Extension](https://chrome.google.com/webstore)
- **API Documentation**: [docs.messageanalyzer.io](https://docs.messageanalyzer.io)
- **Blog**: [blog.messageanalyzer.io](https://blog.messageanalyzer.io)

---

<div align="center">

**Made with ❤️ by [Your Name](https://github.com/YOUR-USERNAME)**

[⬆ Back to Top](#-message-analyzer)

</div>
