require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// ===== CHAT API ROUTE =====
app.post('/api/chat', async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    const { default: OpenAI } = await import('openai');
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are Zanxa AI, the friendly assistant for Zanxa Tech — a premium technology company based in India.

Zanxa Tech offers:
- Creative & Design Services (social media content, brochures, logos, banners)
- Web Development Services (all types of websites, frontend+backend, custom features)
- Courses & Skill Training (trading, AI tools, programming)
- Webinars & Growth Sessions (productivity, career guidance, tech awareness)

Contact:
- Instagram: @zanxa_tech
- LinkedIn: ZanxaTech
- WhatsApp: +91 88702 50890
- Email: zanxatech@gmail.com
- YouTube: @zanxatech

Be friendly, concise, professional, and helpful. Always guide users toward Zanxa Tech's services.`
        },
        { role: 'user', content: message }
      ],
      max_tokens: 300,
      temperature: 0.7
    });

    const reply = completion.choices[0].message.content;
    res.json({ reply });

  } catch (error) {
    console.error('OpenAI error:', error.message);
    res.status(500).json({
      reply: "Hi! Our AI is temporarily unavailable. Please contact us directly at zanxatech@gmail.com or WhatsApp +91 88702 50890 — we'd love to help! 😊"
    });
  }
});

// Serve index.html for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✨ Zanxa Tech server running at http://localhost:${PORT}`);
});
