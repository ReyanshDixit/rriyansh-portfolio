# Reyansh Dixit Portfolio

Professional portfolio showcasing AI/ML and full-stack projects. Built with React, TypeScript, and Vite.

## Live Preview

View the portfolio live: [rriyansh.github.io/rriyansh-portfolio](https://rriyansh.github.io/rriyansh-portfolio)

---

# Professional Project Showcase Presentation Guide

A comprehensive, step-by-step guide for delivering a professional project showcase presentation on a desktop environment. This guide instructs on how to present multiple projects sequentially, ensuring each project is showcased with clarity and professional impact before transitioning to the next.

---

## 1. Organization: Structuring the Portfolio for Maximum Impact

### 1.1 Define Your Narrative Arc

Order projects to tell a story of growth and expertise:

| Position | Project Type | Purpose |
|----------|-------------|---------|
| **First** | Flagship/Featured | Strongest project, highest impact |
| **Middle** | Diverse technical breadth | Show range across domains (AI, ML, full-stack, etc.) |
| **Penultimate** | Most recent/current work | Demonstrate up-to-date skills |
| **Last** | Personal passion project | Leave a memorable, authentic impression |

### 1.2 Project Card Structure

Each project should include:

- **Preview image** (high-resolution, 16:9 aspect ratio)
- **Project number** (e.g., "Project 01")
- **Name** (prominent, Google Sans, bold)
- **Tagline** (one sentence, descriptive)
- **Description** (2–3 sentences, practical impact)
- **Tech tags** (5 max, concise)
- **Two CTAs**: "View case study" and "Source code"

### 1.3 Information Hierarchy

- **Primary**: Project name, tagline, preview image
- **Secondary**: Description, tech stack
- **Tertiary**: Links to case study and source code

---

## 2. Transitions: Moving Smoothly Between Projects

### 2.1 Visual Transition Techniques

- **Fade to neutral**: Briefly fade to background color between projects
- **Slide direction**: Move new content from right to left (forward progression)
- **Scale and reveal**: Slightly scale up the incoming project card
- **Staggered reveal**: Image first, then title, then description (100ms intervals)

### 2.2 Narrative Bridge Script

Before showing the next project, deliver a 15–20 second bridge:

> "That covers how [previous project] handles [technical challenge]. Next, let's look at [project name], which applies similar principles to [new domain/problem]."

### 2.3 Timing per Project

| Segment | Duration |
|---------|----------|
| Project intro (title + tagline) | 10–15 seconds |
| Preview image walkthrough | 20–30 seconds |
| Technical deep-dive (description + tech) | 30–45 seconds |
| Transition to next | 10–15 seconds |
| **Total per project** | **70–105 seconds** |

---

## 3. Presentation Flow: Engagement and Professional Rhythm

### 3.1 Opening (First 60 Seconds)

1. **Hook**: State your value proposition in one sentence
2. **Agenda**: Briefly list project categories (e.g., "AI/ML systems, recommendation engines, MLOps infrastructure")
3. **First project**: Lead with your strongest work immediately

### 3.2 Mid-Presentation (Projects 2–N)

- **Vary pacing**: After a technical deep-dive, follow with a quicker, visual-heavy project
- **Check for understanding**: Pause after complex projects and ask, "Questions before we move on?"
- **Connect themes**: Reference earlier projects when introducing new ones (e.g., "Like ScaleRec, this also uses FAISS, but for video frames instead of items")

### 3.3 Closing (Final Project + Connect)

1. **Final project**: End on a high note with a project that has clear business impact metrics
2. **Summary slide**: One sentence per project + key takeaway
3. **Call to action**: Direct viewers to the Connect section

### 3.4 Professional Rhythm Rules

- **Never read the slide**: Elaborate on what's visible
- **Eye contact**: Look at the audience/camera, not the screen
- **Hand gestures**: Use open palms when referencing on-screen content
- **Pacing**: 130–150 words per minute; pause 2 seconds after key points

---

## 4. Device Detection: Optimizing for Desktop vs. Mobile

### 4.1 JavaScript Detection Logic

Add this utility to detect device type:

```javascript
// utils/deviceDetection.js
export function detectDeviceType() {
  const userAgent = navigator.userAgent;
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
  const isTablet = /iPad|tablet|(Android(?!.*Mobile))/i.test(userAgent);

  if (isTablet) return 'tablet';
  if (isMobile) return 'mobile';
  return 'desktop';
}

export function isDesktop() {
  return detectDeviceType() === 'desktop';
}
```

### 4.2 CSS Media Queries for Layout Optimization

```css
/* Desktop-first approach */
.projects-showcase {
  display: grid;
  gap: 1rem;
  grid-template-columns: minmax(0, 1fr);
}

@media (min-width: 768px) {
  .projects-showcase {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* Mobile: stacked preview-then-info */
@media (max-width: 767px) {
  .project-card-media {
    height: 180px;
  }
  .project-card-body {
    padding: 0.5rem;
  }
}
```

### 4.3 React Hook for Responsive Behavior

```javascript
// hooks/useDeviceType.js
import { useState, useEffect } from 'react';

export function useDeviceType() {
  const [device, setDevice] = useState('desktop');

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setDevice(width < 768 ? 'mobile' : 'desktop');
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return { device, isDesktop: device === 'desktop' };
}
```

### 4.4 Presentation Mode Recommendation

- **Desktop**: Full project cards side-by-side, hover effects enabled, detailed case studies accessible
- **Mobile**: Stacked cards, touch-friendly tap targets (minimum 44px), simplified navigation

---

## 5. Contact/Connect Section: Design with Official Brand Logos

### 5.1 Layout Structure

Place the Connect section as the final section of the portfolio:

```
┌─────────────────────────────────────────────┐
│  CONNECT                                    │
│                                             │
│  [GitHub] [LinkedIn] [LeetCode] [Email]     │
│                                             │
│  Reyansh Dixit                              │
│  AI/ML & Full-Stack Developer               │
│                                             │
│  © 2026 Reyansh Dixit. All rights reserved. │
└─────────────────────────────────────────────┘
```

### 5.2 Brand Logo Guidelines

| Platform | Logo Source | Recommended Size | Color Handling |
|----------|-------------|------------------|----------------|
| GitHub | `cdn.simpleicons.org/github/334155` | 24×24px | Invert to white in dark mode |
| LinkedIn | `cdn.simpleicons.org/linkedin/334155` | 24×24px | Invert to white in dark mode |
| LeetCode | `cdn.simpleicons.org/leetcode/334155` | 24×24px | Invert to white in dark mode |
| Email/ProtonMail | `cdn.simpleicons.org/protonmail/334155` | 24×24px | Invert to white in dark mode |

### 5.3 Implementation Example

```tsx
// components/ConnectSection.tsx
import { PERSONAL } from "@/lib/constants";

export function ConnectSection() {
  const links = [
    { href: PERSONAL.github, brand: "github", label: "Github" },
    { href: PERSONAL.linkedin, brand: "linkedin", label: "Linkedin" },
    { href: PERSONAL.leetcode, brand: "leetcode", label: "Leetcode" },
    { href: `mailto:${PERSONAL.email}`, brand: "protonmail", label: "Email" },
  ];

  return (
    <section id="connect" className="connect-section">
      <h2 className="font-ui text-label">Connect</h2>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className="flex items-center justify-center w-10 h-10 rounded-lg font-ui glass border border-line/40 text-ink-secondary hover:text-accent hover:border-accent/30 transition-all duration-200 hover:scale-105"
          >
            <img
              src={`https://cdn.simpleicons.org/${link.brand}/334155`}
              alt={`${link.label} logo`}
              className="brand-logo w-5 h-5"
              loading="lazy"
              decoding="async"
            />
          </a>
        ))}
      </div>
      <p className="text-sm text-ink-secondary mt-4">{PERSONAL.role}</p>
    </section>
  );
}
```

### 5.4 Dark Mode Logo Handling

Add this CSS to ensure brand logos remain visible in dark themes:

```css
.brand-logo {
  filter: grayscale(0.4);
  transition: filter 0.2s ease;
}

@media (prefers-color-scheme: dark) {
  .brand-logo {
    filter: invert(1) grayscale(0);
  }
}

.brand-logo:hover {
  filter: grayscale(0);
}

@media (prefers-color-scheme: dark) {
  .brand-logo:hover {
    filter: invert(1) grayscale(0);
  }
}
```

### 5.5 Sentence Case Label Convention

Use sentence case for all social media labels:

- ✅ "Github", "Linkedin", "Leetcode", "Email"
- ❌ "GITHUB", "LINKEDIN", "LEETCODE", "EMAIL"

This maintains visual consistency and professional polish.

---

## 6. Desktop Presentation Checklist

Before going live, verify:

- [ ] All project preview images load at full resolution
- [ ] "View case study" opens the correct project modal
- [ ] "Source code" links open the correct GitHub repositories in new tabs
- [ ] Social links navigate to the correct profiles
- [ ] Dark mode renders all text and logos with sufficient contrast
- [ ] Marquee skills slider animates smoothly at constant speed
- [ ] Mobile layout stacks correctly when resizing the browser
- [ ] No blue focus rings appear on tapped/focused project cards
- [ ] All rounded corners are consistent (use `--btn-radius` variable)
- [ ] About section text is at readable size (`text-base`, not `text-lg`)
- [ ] Featured Projects heading uses Google Sans bold font

---

## 7. Delivery Script Template

**Opening:**

"Good [morning/afternoon]. I'm Reyansh Dixit, an AI/ML and full-stack developer. Today I'll walk you through [X] projects I've built, spanning recommendation systems, MLOps infrastructure, multimodal search, and domain-adapted LLMs."

**Per Project:**

1. Show the project card
2. Read the tagline aloud
3. Describe the problem it solves (30 seconds)
4. Highlight the tech stack (15 seconds)
5. Mention the business impact or metrics (30 seconds)
6. Transition to the next project

**Closing:**

"That concludes the showcase. All source code is available on GitHub, and you can reach me via the links in the Connect section. Thank you."

---

## Projects Featured

| Project | Description | Tech Stack |
|---------|-------------|------------|
| **LLM-Forge** | QLoRA fine-tuning and vLLM inference serving | QLoRA, bitsandbytes, vLLM, PagedAttention |
| **AgentFlow** | State-driven multi-agent orchestration engine | LangGraph, Redis, SQLite |
| **StreamSearch** | Low-latency multimodal video search | CLIP, Kafka, TensorRT |
| **ML-Sentinel** | Automated MLOps with drift monitoring | Feast, Evidently AI, Kubeflow |
| **ScaleRec** | Two-tower deep learning recommendation system | FAISS, XGBoost |
| **SecureDoc AI** | Guardrailed enterprise RAG pipeline | Qdrant, BM25, NeMo Guardrails, RAGAS |
| **Epic Agent** | Personal AI agent with face, voice, chat workspace | TypeScript, React, Node.js |

---

**Repository**: `https://github.com/rriyansh/rriyansh-portfolio.git` (main branch)
