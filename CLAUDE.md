@AGENTS.md
# Project Overview
This is a "Wall of Shame" directory for stupid, AI-generated "vibe-coded" side projects. 
The tone is highly sarcastic, playful, and cynical. Think "Product Hunt, but for digital garbage."

# Tech Stack & Architecture
- **Framework:** React (Vite)
- **Styling:** Tailwind CSS (Strict Dark Mode)
- **State/i18n:** Use React Context for a simple EN/VN language toggle switch.
- **Database:** Supabase (implement UI with mock data first, wire up DB later).

# Dual-Language (EN/VN) Strategy
- Implement a global `LanguageContext` with an 'en' and 'vn' state.
- Create a lightweight dictionary object for translations rather than a heavy i18n library.
- Place a toggle in the top-right navigation header (e.g., `EN | VN`).
- Ensure UI components gracefully handle longer Vietnamese text strings without breaking the grid.

# Design & Tone Guidelines (Stooopidea Branding)
- **Hero Title:** "The internet's finest stooopid ideas" / "Những ý tưởng 'stooopid' rực rỡ nhất cõi mạng"
- **Hero Subtitle:** "Built for fun, solving problems that absolutely nobody has." / "Code bằng hệ tâm linh, deploy bằng sự liều lĩnh, để giải quyết những bài toán mà... không ai gặp phải."
- **Stats Bar:** Use "Stooopideas", "Lượt cười chê" (Laughs/Pity Votes), "Điểm Stooopid TB" (Avg Stooopid Score).
- **Card Tags:** e.g., "10/10 Đỉnh Cao Stooopid".
- **Call to Action (Links):** "Chiêm ngưỡng sự vô tri →".
- **Submit Button:** "+ Nộp Stooopidea" (Top right).


# Coding Conventions
- Build isolated, modular functional components (e.g., `ProjectCard`, `LanguageToggle`, `StatsBar`).
- Use strict Tailwind utility classes. Maintain a dark, muted aesthetic (slate/navy backgrounds, subtle borders).