# Mission Statement Generator

A professional web application that uses AI to generate clear, impactful mission statements for organizations and corporate functions. Powered by Claude Sonnet 4 via the Anthropic API.

## Features

- **Dual Mode Selection**: Choose between generating a mission statement for an organization or a corporate function/department
- **Smart AI Generation**: Uses Claude Sonnet 4 to create jargon-free, impactful mission statements
- **Secure API Key Management**: API key stored locally in browser, never sent to external servers
- **Professional Design**: Dark theme with gold accents, elegant typography, and smooth animations
- **User-Friendly Interface**:
  - Copy to clipboard functionality
  - Regenerate for alternative versions
  - Start over to create new mission statements
  - Responsive design for all devices

## Tech Stack

- **React** - UI framework
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Anthropic API** - Claude Sonnet 4 for AI generation
- **Google Fonts** - Cormorant Garamond (headings) and Inter (body text)

## Prerequisites

- Node.js (version 16 or higher)
- An Anthropic API key ([Get one here](https://console.anthropic.com/))

## Installation

1. Clone or navigate to this directory:
```bash
cd mission-statement-generator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. (Optional) Create a `.env` file to auto-load your API key:
```bash
cp .env.example .env
# Edit .env and add your Anthropic API key
```

5. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:3000` or another port if 3000 is in use)

## Usage

1. **API Key Setup** (choose one method):
   - **Option A**: Create a `.env` file with `VITE_ANTHROPIC_API_KEY=your-key-here` (API key auto-loads)
   - **Option B**: Enter your API key when prompted on first launch (stored in browser's localStorage)

2. **Choose Mode**:
   - **Organization**: For companies, nonprofits, or standalone organizations
   - **Corporate Function**: For departments or teams within larger organizations

3. **Fill Out the Form**:
   - **Required Fields**:
     - Purpose (Why): Why does your organization/function exist?
     - Core Activity (What): What do you do?
     - Beneficiaries (Who): Who benefits from your work?
     - *For Functions Only*: Organizational Contribution
   - **Optional Fields**:
     - Approach/Differentiator (How): What makes you unique?
     - Scope: Geographic or operational scope
     - *For Functions Only*: Key Stakeholders

4. **Generate**: Click "Generate Mission Statement" to create your AI-powered mission statement

5. **Review Results**:
   - Copy the generated statement to clipboard
   - Regenerate for alternative versions
   - Start over to create a new mission statement

## Project Structure

```
mission-statement-generator/
├── src/
│   ├── components/
│   │   ├── ApiKeyInput.jsx      # API key input component
│   │   ├── ModeSelection.jsx    # Mode selection screen
│   │   ├── MissionForm.jsx      # Input form for mission data
│   │   └── Results.jsx          # Results display component
│   ├── App.jsx                  # Main application component
│   ├── index.css                # Global styles and animations
│   └── main.jsx                 # Application entry point
├── public/                      # Static assets
├── index.html                   # HTML template
├── package.json                 # Dependencies and scripts
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
└── vite.config.js               # Vite configuration
```

## Deployment

This application requires both a frontend and backend server. The easiest way to deploy is using Render.

### Deploy to Render (Free)

1. **Push your code to GitHub** (see instructions below)

2. **Create a Render account** at [render.com](https://render.com)

3. **Create a new Web Service**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure the service:
     - **Name**: `mission-statement-generator`
     - **Environment**: `Node`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Add Environment Variable**:
       - Key: `VITE_ANTHROPIC_API_KEY`
       - Value: Your Anthropic API key

4. **Deploy!** Render will automatically build and deploy your app

5. **Update the frontend** to use your deployed backend URL:
   - In `src/App.jsx`, change `http://localhost:3500` to your Render URL

### Alternative: Deploy Frontend + Backend Separately

**Backend (Render/Railway):**
- Deploy `server.js` as a web service
- Set `VITE_ANTHROPIC_API_KEY` environment variable

**Frontend (Vercel/Netlify):**
- Deploy the Vite build
- Update API endpoint in code to point to your backend URL

## Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory. You can preview the production build with:

```bash
npm run preview
```

## Customization

### Colors
Edit `tailwind.config.js` to customize the gold accent color:
```javascript
colors: {
  gold: {
    DEFAULT: '#d4af37',  // Change this
    light: '#f0dc78',    // And this
    dark: '#b8941f',     // And this
  },
}
```

### Fonts
Change fonts in `src/index.css`:
```css
@import url('your-google-fonts-url');
```

### AI Model
To use a different Claude model, update the model name in `src/App.jsx`:
```javascript
model: 'claude-sonnet-4-20250514'  // Change this
```

## Security Notes

- Your API key is stored in localStorage and only sent to Anthropic's API
- The application runs entirely client-side
- No data is sent to any third-party servers except Anthropic
- For production use, consider implementing a backend proxy to protect your API key

## Troubleshooting

### API Key Issues
- Ensure your API key starts with `sk-ant-`
- Check that your key has sufficient credits in the Anthropic Console
- Click "Change API Key" to update your stored key

### Build Errors
- Delete `node_modules` and run `npm install` again
- Clear your browser cache
- Ensure you're using Node.js version 16 or higher

## Pushing to GitHub

1. **Create a new repository** on GitHub (don't initialize with README)

2. **Push your code**:
```bash
git add .
git commit -m "Initial commit: Mission Statement Generator"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

**Important**: The `.env` file is already in `.gitignore`, so your API key will NOT be pushed to GitHub. You'll need to set it as an environment variable in your deployment platform.

## License

MIT

## Credits

Built with Claude Code and powered by Anthropic's Claude Sonnet 4.
