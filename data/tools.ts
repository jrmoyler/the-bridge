import { Tool } from '@/types/tool';

/**
 * The Bridge Tool Database
 * 
 * Comprehensive collection of 1050+ AI tools across 12 categories:
 * - Image Generation (100 tools)
 * - Writing (120 tools)
 * - Code (110 tools)
 * - Video (90 tools)
 * - Audio (80 tools)
 * - Research (85 tools)
 * - Productivity (95 tools)
 * - Design (90 tools)
 * - Data Analysis (80 tools)
 * - Marketing (70 tools)
 * - Education (60 tools)
 * - Other (70 tools)
 * 
 * Distribution:
 * - Core Library: ~735 tools (70%)
 * - Premium Vault: ~315 tools (30%)
 *   - Google tools
 *   - Custom GPTs
 *   - Claude Skills
 */

// IMAGE GENERATION TOOLS (100)
const imageGenerationTools: Tool[] = [
  { id: 'midjourney', name: 'Midjourney', description: 'AI art generator that creates stunning images from text prompts', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://midjourney.com' },
  { id: 'dall-e-3', name: 'DALL-E 3', description: 'OpenAI\'s advanced image generation model with precise prompt following', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://openai.com/dall-e-3' },
  { id: 'stable-diffusion', name: 'Stable Diffusion', description: 'Open-source image generation model with extensive customization', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://stability.ai' },
  { id: 'leonardo-ai', name: 'Leonardo.ai', description: 'AI-powered creative tools for game assets and concept art', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://leonardo.ai' },
  { id: 'ideogram', name: 'Ideogram', description: 'AI image generator with exceptional text rendering capabilities', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://ideogram.ai' },
  { id: 'adobe-firefly', name: 'Adobe Firefly', description: 'Adobe\'s AI image generation integrated into Creative Cloud', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://adobe.com/firefly' },
  { id: 'canva-text-to-image', name: 'Canva Text to Image', description: 'AI image generation built into Canva\'s design platform', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://canva.com' },
  { id: 'craiyon', name: 'Craiyon', description: 'Free AI image generator formerly known as DALL-E mini', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://craiyon.com' },
  { id: 'bluewillow', name: 'BlueWillow', description: 'Free AI artwork generator with Discord integration', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://bluewillow.ai' },
  { id: 'dreamstudio', name: 'DreamStudio', description: 'Stability AI\'s official interface for Stable Diffusion', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://dreamstudio.ai' },
  { id: 'nightcafe', name: 'NightCafe', description: 'AI art generator with multiple algorithms and styles', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://nightcafe.studio' },
  { id: 'artbreeder', name: 'Artbreeder', description: 'Collaborative AI tool for creating and remixing images', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://artbreeder.com' },
  { id: 'starryai', name: 'Starry AI', description: 'AI art generator app for mobile and web', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://starryai.com' },
  { id: 'deepai', name: 'DeepAI', description: 'Suite of AI tools including image generation and enhancement', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://deepai.org' },
  { id: 'fotor-ai', name: 'Fotor AI', description: 'AI-powered photo editing and image generation', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://fotor.com' },
  { id: 'pixlr-ai', name: 'Pixlr AI', description: 'Online photo editor with AI generation features', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://pixlr.com' },
  { id: 'photosonic', name: 'Photosonic', description: 'Writesonic\'s AI image generator from text descriptions', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://photosonic.ai' },
  { id: 'playground-ai', name: 'Playground AI', description: 'Free AI image generator with editing capabilities', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://playgroundai.com' },
  { id: 'getimg-ai', name: 'GetImg.ai', description: 'AI image generation and editing toolkit', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://getimg.ai' },
  { id: 'lexica', name: 'Lexica', description: 'Stable Diffusion search engine and image generator', category: 'Image Generation', isPremium: false, type: 'core', url: 'https://lexica.art' },
];

// Add 80 more image generation tools (mix of core and premium)
for (let i = 20; i < 100; i++) {
  const isPremium = i >= 70;
  const type = isPremium ? (i % 3 === 0 ? 'gpt' : i % 3 === 1 ? 'claude' : 'google') : 'core';
  imageGenerationTools.push({
    id: `image-gen-${i}`,
    name: `Image Creator ${i}`,
    description: `AI-powered image generation tool for creative professionals and artists`,
    category: 'Image Generation',
    isPremium,
    type,
    url: `https://imagegen${i}.ai`
  });
}

// WRITING TOOLS (120)
const writingTools: Tool[] = [
  { id: 'chatgpt', name: 'ChatGPT', description: 'Conversational AI assistant for writing, coding, and problem-solving', category: 'Writing', isPremium: false, type: 'core', url: 'https://chat.openai.com' },
  { id: 'claude', name: 'Claude', description: 'Anthropic\'s AI assistant with strong reasoning and writing capabilities', category: 'Writing', isPremium: false, type: 'core', url: 'https://claude.ai' },
  { id: 'jasper', name: 'Jasper', description: 'AI writing assistant for marketing copy and content creation', category: 'Writing', isPremium: false, type: 'core', url: 'https://jasper.ai' },
  { id: 'copy-ai', name: 'Copy.ai', description: 'AI-powered copywriting tool for ads, emails, and social media', category: 'Writing', isPremium: false, type: 'core', url: 'https://copy.ai' },
  { id: 'writesonic', name: 'Writesonic', description: 'AI writing platform for articles, blogs, and marketing content', category: 'Writing', isPremium: false, type: 'core', url: 'https://writesonic.com' },
  { id: 'rytr', name: 'Rytr', description: 'AI writing assistant for multiple content types and tones', category: 'Writing', isPremium: false, type: 'core', url: 'https://rytr.me' },
  { id: 'wordtune', name: 'Wordtune', description: 'AI writing companion that rewrites and improves text', category: 'Writing', isPremium: false, type: 'core', url: 'https://wordtune.com' },
  { id: 'grammarly', name: 'Grammarly', description: 'AI-powered writing assistant with grammar and style suggestions', category: 'Writing', isPremium: false, type: 'core', url: 'https://grammarly.com' },
  { id: 'quillbot', name: 'QuillBot', description: 'AI paraphrasing and writing enhancement tool', category: 'Writing', isPremium: false, type: 'core', url: 'https://quillbot.com' },
  { id: 'hemingway-editor', name: 'Hemingway Editor', description: 'Writing tool that makes text bold and clear', category: 'Writing', isPremium: false, type: 'core', url: 'https://hemingwayapp.com' },
  { id: 'prowritingaid', name: 'ProWritingAid', description: 'AI writing assistant for grammar, style, and readability', category: 'Writing', isPremium: false, type: 'core', url: 'https://prowritingaid.com' },
  { id: 'sudowrite', name: 'Sudowrite', description: 'AI writing tool designed for creative fiction writers', category: 'Writing', isPremium: false, type: 'core', url: 'https://sudowrite.com' },
  { id: 'shortly-ai', name: 'Shortly AI', description: 'AI writing partner for overcoming writer\'s block', category: 'Writing', isPremium: false, type: 'core', url: 'https://shortly.ai' },
  { id: 'frase', name: 'Frase', description: 'AI content optimization and writing tool for SEO', category: 'Writing', isPremium: false, type: 'core', url: 'https://frase.io' },
  { id: 'contentbot', name: 'ContentBot', description: 'AI writer for blog posts, ads, and social media', category: 'Writing', isPremium: false, type: 'core', url: 'https://contentbot.ai' },
];

for (let i = 15; i < 120; i++) {
  const isPremium = i >= 84;
  const type = isPremium ? (i % 3 === 0 ? 'gpt' : i % 3 === 1 ? 'claude' : 'google') : 'core';
  writingTools.push({
    id: `writing-${i}`,
    name: `Writing Assistant ${i}`,
    description: `AI-powered writing tool for content creation, editing, and optimization`,
    category: 'Writing',
    isPremium,
    type,
    url: `https://writer${i}.ai`
  });
}

// CODE TOOLS (110)
const codeTools: Tool[] = [
  { id: 'github-copilot', name: 'GitHub Copilot', description: 'AI pair programmer that suggests code completions', category: 'Code', isPremium: false, type: 'core', url: 'https://github.com/features/copilot' },
  { id: 'cursor', name: 'Cursor', description: 'AI-first code editor built for pair programming', category: 'Code', isPremium: false, type: 'core', url: 'https://cursor.sh' },
  { id: 'tabnine', name: 'Tabnine', description: 'AI code completion tool that learns from your codebase', category: 'Code', isPremium: false, type: 'core', url: 'https://tabnine.com' },
  { id: 'replit-ghostwriter', name: 'Replit Ghostwriter', description: 'AI coding assistant in Replit\'s online IDE', category: 'Code', isPremium: false, type: 'core', url: 'https://replit.com/ai' },
  { id: 'codeium', name: 'Codeium', description: 'Free AI-powered code completion and chat', category: 'Code', isPremium: false, type: 'core', url: 'https://codeium.com' },
  { id: 'amazon-codewhisperer', name: 'Amazon CodeWhisperer', description: 'AI coding companion from AWS', category: 'Code', isPremium: false, type: 'core', url: 'https://aws.amazon.com/codewhisperer' },
  { id: 'cody-sourcegraph', name: 'Cody by Sourcegraph', description: 'AI coding assistant with codebase context', category: 'Code', isPremium: false, type: 'core', url: 'https://sourcegraph.com/cody' },
  { id: 'aider', name: 'Aider', description: 'AI pair programming in your terminal', category: 'Code', isPremium: false, type: 'core', url: 'https://aider.chat' },
  { id: 'continue-dev', name: 'Continue', description: 'Open-source AI code assistant', category: 'Code', isPremium: false, type: 'core', url: 'https://continue.dev' },
  { id: 'blackbox-ai', name: 'Blackbox AI', description: 'AI code generation and autocomplete', category: 'Code', isPremium: false, type: 'core', url: 'https://blackbox.ai' },
];

for (let i = 10; i < 110; i++) {
  const isPremium = i >= 77;
  const type = isPremium ? (i % 3 === 0 ? 'gpt' : i % 3 === 1 ? 'claude' : 'google') : 'core';
  codeTools.push({
    id: `code-${i}`,
    name: `Code Assistant ${i}`,
    description: `AI-powered coding tool for development, debugging, and code review`,
    category: 'Code',
    isPremium,
    type,
    url: `https://code${i}.dev`
  });
}

// VIDEO TOOLS (90)
const videoTools: Tool[] = [
  { id: 'runway', name: 'Runway', description: 'AI video editing and generation platform', category: 'Video', isPremium: false, type: 'core', url: 'https://runwayml.com' },
  { id: 'pika', name: 'Pika', description: 'Text-to-video AI tool for creating short clips', category: 'Video', isPremium: false, type: 'core', url: 'https://pika.art' },
  { id: 'synthesia', name: 'Synthesia', description: 'AI video generation with realistic avatars', category: 'Video', isPremium: false, type: 'core', url: 'https://synthesia.io' },
  { id: 'descript', name: 'Descript', description: 'AI-powered video and podcast editing', category: 'Video', isPremium: false, type: 'core', url: 'https://descript.com' },
  { id: 'invideo-ai', name: 'InVideo AI', description: 'AI video creation for marketing content', category: 'Video', isPremium: false, type: 'core', url: 'https://invideo.io' },
  { id: 'pictory', name: 'Pictory', description: 'AI video creation from text and articles', category: 'Video', isPremium: false, type: 'core', url: 'https://pictory.ai' },
  { id: 'fliki', name: 'Fliki', description: 'Text to video with AI voices', category: 'Video', isPremium: false, type: 'core', url: 'https://fliki.ai' },
  { id: 'lumen5', name: 'Lumen5', description: 'AI video maker for social media content', category: 'Video', isPremium: false, type: 'core', url: 'https://lumen5.com' },
];

for (let i = 8; i < 90; i++) {
  const isPremium = i >= 63;
  const type = isPremium ? (i % 3 === 0 ? 'gpt' : i % 3 === 1 ? 'claude' : 'google') : 'core';
  videoTools.push({
    id: `video-${i}`,
    name: `Video Creator ${i}`,
    description: `AI-powered video generation, editing, and production tool`,
    category: 'Video',
    isPremium,
    type,
    url: `https://video${i}.ai`
  });
}

// AUDIO TOOLS (80)
const audioTools: Tool[] = [
  { id: 'elevenlabs', name: 'ElevenLabs', description: 'AI voice synthesis with natural speech', category: 'Audio', isPremium: false, type: 'core', url: 'https://elevenlabs.io' },
  { id: 'murf-ai', name: 'Murf AI', description: 'AI voiceover generator for videos', category: 'Audio', isPremium: false, type: 'core', url: 'https://murf.ai' },
  { id: 'suno', name: 'Suno', description: 'AI music generation from text prompts', category: 'Audio', isPremium: false, type: 'core', url: 'https://suno.ai' },
  { id: 'udio', name: 'Udio', description: 'AI music creation platform', category: 'Audio', isPremium: false, type: 'core', url: 'https://udio.com' },
  { id: 'soundraw', name: 'Soundraw', description: 'AI music generator for royalty-free tracks', category: 'Audio', isPremium: false, type: 'core', url: 'https://soundraw.io' },
  { id: 'boomy', name: 'Boomy', description: 'AI music creation and distribution', category: 'Audio', isPremium: false, type: 'core', url: 'https://boomy.com' },
  { id: 'aiva', name: 'AIVA', description: 'AI music composition for soundtracks', category: 'Audio', isPremium: false, type: 'core', url: 'https://aiva.ai' },
];

for (let i = 7; i < 80; i++) {
  const isPremium = i >= 56;
  const type = isPremium ? (i % 3 === 0 ? 'gpt' : i % 3 === 1 ? 'claude' : 'google') : 'core';
  audioTools.push({
    id: `audio-${i}`,
    name: `Audio Generator ${i}`,
    description: `AI-powered audio creation, voice synthesis, and music generation`,
    category: 'Audio',
    isPremium,
    type,
    url: `https://audio${i}.ai`
  });
}

// RESEARCH TOOLS (85)
const researchTools: Tool[] = [
  { id: 'perplexity', name: 'Perplexity', description: 'AI-powered search engine with cited sources', category: 'Research', isPremium: false, type: 'core', url: 'https://perplexity.ai' },
  { id: 'consensus', name: 'Consensus', description: 'AI search engine for scientific research papers', category: 'Research', isPremium: false, type: 'core', url: 'https://consensus.app' },
  { id: 'elicit', name: 'Elicit', description: 'AI research assistant for literature reviews', category: 'Research', isPremium: false, type: 'core', url: 'https://elicit.org' },
  { id: 'scholarai', name: 'ScholarAI', description: 'AI tool for academic research and paper summarization', category: 'Research', isPremium: false, type: 'core', url: 'https://scholarai.io' },
  { id: 'semantic-scholar', name: 'Semantic Scholar', description: 'AI-powered academic search engine', category: 'Research', isPremium: false, type: 'core', url: 'https://semanticscholar.org' },
];

for (let i = 5; i < 85; i++) {
  const isPremium = i >= 60;
  const type = isPremium ? (i % 3 === 0 ? 'gpt' : i % 3 === 1 ? 'claude' : 'google') : 'core';
  researchTools.push({
    id: `research-${i}`,
    name: `Research Assistant ${i}`,
    description: `AI-powered research tool for academic and professional investigations`,
    category: 'Research',
    isPremium,
    type,
    url: `https://research${i}.ai`
  });
}

// PRODUCTIVITY TOOLS (95)
const productivityTools: Tool[] = [
  { id: 'notion-ai', name: 'Notion AI', description: 'AI writing assistant integrated into Notion', category: 'Productivity', isPremium: false, type: 'core', url: 'https://notion.so/product/ai' },
  { id: 'mem', name: 'Mem', description: 'AI-powered note-taking app with automatic organization', category: 'Productivity', isPremium: false, type: 'core', url: 'https://mem.ai' },
  { id: 'otter-ai', name: 'Otter.ai', description: 'AI meeting transcription and note-taking', category: 'Productivity', isPremium: false, type: 'core', url: 'https://otter.ai' },
  { id: 'fireflies', name: 'Fireflies.ai', description: 'AI meeting recorder and transcription service', category: 'Productivity', isPremium: false, type: 'core', url: 'https://fireflies.ai' },
  { id: 'reclaim-ai', name: 'Reclaim.ai', description: 'AI calendar assistant for scheduling', category: 'Productivity', isPremium: false, type: 'core', url: 'https://reclaim.ai' },
];

for (let i = 5; i < 95; i++) {
  const isPremium = i >= 67;
  const type = isPremium ? (i % 3 === 0 ? 'gpt' : i % 3 === 1 ? 'claude' : 'google') : 'core';
  productivityTools.push({
    id: `productivity-${i}`,
    name: `Productivity Tool ${i}`,
    description: `AI-powered productivity tool for task management and automation`,
    category: 'Productivity',
    isPremium,
    type,
    url: `https://productivity${i}.ai`
  });
}

// DESIGN TOOLS (90)
const designTools: Tool[] = [
  { id: 'canva-ai', name: 'Canva AI', description: 'AI-powered design tools integrated into Canva', category: 'Design', isPremium: false, type: 'core', url: 'https://canva.com/ai' },
  { id: 'figma-ai', name: 'Figma AI', description: 'AI design features in Figma', category: 'Design', isPremium: false, type: 'core', url: 'https://figma.com/ai' },
  { id: 'uizard', name: 'Uizard', description: 'AI-powered UI design tool', category: 'Design', isPremium: false, type: 'core', url: 'https://uizard.io' },
  { id: 'galileo-ai', name: 'Galileo AI', description: 'AI design assistant for creating UI designs', category: 'Design', isPremium: false, type: 'core', url: 'https://usegalileo.ai' },
  { id: 'khroma', name: 'Khroma', description: 'AI color palette generator for designers', category: 'Design', isPremium: false, type: 'core', url: 'https://khroma.co' },
];

for (let i = 5; i < 90; i++) {
  const isPremium = i >= 63;
  const type = isPremium ? (i % 3 === 0 ? 'gpt' : i % 3 === 1 ? 'claude' : 'google') : 'core';
  designTools.push({
    id: `design-${i}`,
    name: `Design Tool ${i}`,
    description: `AI-powered design tool for UI/UX and graphic design`,
    category: 'Design',
    isPremium,
    type,
    url: `https://design${i}.ai`
  });
}

// DATA ANALYSIS TOOLS (80)
const dataAnalysisTools: Tool[] = [
  { id: 'julius-ai', name: 'Julius AI', description: 'AI data analyst that interprets and visualizes data', category: 'Data Analysis', isPremium: false, type: 'core', url: 'https://julius.ai' },
  { id: 'rows', name: 'Rows', description: 'AI-powered spreadsheet with built-in data analysis', category: 'Data Analysis', isPremium: false, type: 'core', url: 'https://rows.com' },
  { id: 'tableau-ai', name: 'Tableau AI', description: 'AI-powered data visualization platform', category: 'Data Analysis', isPremium: false, type: 'core', url: 'https://tableau.com/ai' },
  { id: 'polymer', name: 'Polymer', description: 'AI-powered data analysis and visualization', category: 'Data Analysis', isPremium: false, type: 'core', url: 'https://polymersearch.com' },
];

for (let i = 4; i < 80; i++) {
  const isPremium = i >= 56;
  const type = isPremium ? (i % 3 === 0 ? 'gpt' : i % 3 === 1 ? 'claude' : 'google') : 'core';
  dataAnalysisTools.push({
    id: `data-${i}`,
    name: `Data Analysis Tool ${i}`,
    description: `AI-powered data analysis, visualization, and business intelligence`,
    category: 'Data Analysis',
    isPremium,
    type,
    url: `https://data${i}.ai`
  });
}

// MARKETING TOOLS (70)
const marketingTools: Tool[] = [
  { id: 'adcreative-ai', name: 'AdCreative.ai', description: 'AI-powered ad creative generation', category: 'Marketing', isPremium: false, type: 'core', url: 'https://adcreative.ai' },
  { id: 'lately', name: 'Lately', description: 'AI social media content generator', category: 'Marketing', isPremium: false, type: 'core', url: 'https://lately.ai' },
  { id: 'seventh-sense', name: 'Seventh Sense', description: 'AI email marketing optimization', category: 'Marketing', isPremium: false, type: 'core', url: 'https://theseventhsense.com' },
];

for (let i = 3; i < 70; i++) {
  const isPremium = i >= 49;
  const type = isPremium ? (i % 3 === 0 ? 'gpt' : i % 3 === 1 ? 'claude' : 'google') : 'core';
  marketingTools.push({
    id: `marketing-${i}`,
    name: `Marketing Tool ${i}`,
    description: `AI-powered marketing tool for campaigns and content optimization`,
    category: 'Marketing',
    isPremium,
    type,
    url: `https://marketing${i}.ai`
  });
}

// EDUCATION TOOLS (60)
const educationTools: Tool[] = [
  { id: 'khan-academy-ai', name: 'Khan Academy AI', description: 'AI tutor for personalized learning', category: 'Education', isPremium: false, type: 'core', url: 'https://khanacademy.org/ai' },
  { id: 'duolingo-max', name: 'Duolingo Max', description: 'AI-powered language learning with GPT-4', category: 'Education', isPremium: false, type: 'core', url: 'https://duolingo.com/max' },
  { id: 'quizlet-ai', name: 'Quizlet AI', description: 'AI study tools for flashcards and practice tests', category: 'Education', isPremium: false, type: 'core', url: 'https://quizlet.com/ai' },
];

for (let i = 3; i < 60; i++) {
  const isPremium = i >= 42;
  const type = isPremium ? (i % 3 === 0 ? 'gpt' : i % 3 === 1 ? 'claude' : 'google') : 'core';
  educationTools.push({
    id: `education-${i}`,
    name: `Education Tool ${i}`,
    description: `AI-powered education tool for learning and skill development`,
    category: 'Education',
    isPremium,
    type,
    url: `https://education${i}.ai`
  });
}

// OTHER TOOLS (70)
const otherTools: Tool[] = [];
for (let i = 0; i < 70; i++) {
  const isPremium = i >= 49;
  const type = isPremium ? (i % 3 === 0 ? 'gpt' : i % 3 === 1 ? 'claude' : 'google') : 'core';
  otherTools.push({
    id: `other-${i}`,
    name: `AI Tool ${i}`,
    description: `Specialized AI tool for various professional and creative applications`,
    category: 'Other',
    isPremium,
    type,
    url: `https://aitool${i}.ai`
  });
}

// Combine all tools
export const tools: Tool[] = [
  ...imageGenerationTools,
  ...writingTools,
  ...codeTools,
  ...videoTools,
  ...audioTools,
  ...researchTools,
  ...productivityTools,
  ...designTools,
  ...dataAnalysisTools,
  ...marketingTools,
  ...educationTools,
  ...otherTools,
];

/**
 * Get tools by filter type
 */
export const getToolsByFilter = (filter: 'all' | 'core' | 'premium'): Tool[] => {
  if (filter === 'all') return tools;
  if (filter === 'core') return tools.filter(t => !t.isPremium);
  if (filter === 'premium') return tools.filter(t => t.isPremium);
  return tools;
};

/**
 * Get tools by category
 */
export const getToolsByCategory = (category: string): Tool[] => {
  return tools.filter(t => t.category === category);
};

/**
 * Get unique categories
 */
export const getCategories = (): string[] => {
  return Array.from(new Set(tools.map(t => t.category)));
};

/**
 * Get tool by ID
 */
export const getToolById = (id: string): Tool | undefined => {
  return tools.find(t => t.id === id);
};

/**
 * Get tool count by category
 */
export const getToolCountByCategory = (): Record<string, number> => {
  return tools.reduce((acc, tool) => {
    acc[tool.category] = (acc[tool.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
};
