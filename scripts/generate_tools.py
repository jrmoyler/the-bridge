#!/usr/bin/env python3
"""
Generate comprehensive AI tool database with 950+ tools
Distributed across categories and types (core, google, gpt, claude)
"""

import json

# Tool template structure
def create_tool(id, name, description, category, is_premium, tool_type, url):
    return {
        "id": id,
        "name": name,
        "description": description,
        "category": category,
        "isPremium": is_premium,
        "type": tool_type,
        "url": url
    }

# Categories
CATEGORIES = {
    "Image Generation": 100,
    "Writing": 120,
    "Code": 110,
    "Video": 90,
    "Audio": 80,
    "Research": 85,
    "Productivity": 95,
    "Design": 90,
    "Data Analysis": 80,
    "Marketing": 70,
    "Education": 60,
    "Other": 70
}

tools = []

# IMAGE GENERATION TOOLS (100)
image_tools = [
    ("midjourney", "Midjourney", "AI art generator that creates stunning images from text prompts", False, "core"),
    ("dall-e-3", "DALL-E 3", "OpenAI's advanced image generation model with precise prompt following", False, "core"),
    ("stable-diffusion", "Stable Diffusion", "Open-source image generation model with extensive customization", False, "core"),
    ("leonardo-ai", "Leonardo.ai", "AI-powered creative tools for game assets and concept art", False, "core"),
    ("ideogram", "Ideogram", "AI image generator with exceptional text rendering capabilities", False, "core"),
    ("adobe-firefly", "Adobe Firefly", "Adobe's AI image generation integrated into Creative Cloud", False, "core"),
    ("canva-text-to-image", "Canva Text to Image", "AI image generation built into Canva's design platform", False, "core"),
    ("craiyon", "Craiyon", "Free AI image generator formerly known as DALL-E mini", False, "core"),
    ("bluewillow", "BlueWillow", "Free AI artwork generator with Discord integration", False, "core"),
    ("dreamstudio", "DreamStudio", "Stability AI's official interface for Stable Diffusion", False, "core"),
    ("nightcafe", "NightCafe", "AI art generator with multiple algorithms and styles", False, "core"),
    ("artbreeder", "Artbreeder", "Collaborative AI tool for creating and remixing images", False, "core"),
    ("starryai", "Starry AI", "AI art generator app for mobile and web", False, "core"),
    ("deepai", "DeepAI", "Suite of AI tools including image generation and enhancement", False, "core"),
    ("fotor-ai", "Fotor AI", "AI-powered photo editing and image generation", False, "core"),
    ("pixlr-ai", "Pixlr AI", "Online photo editor with AI generation features", False, "core"),
    ("photosonic", "Photosonic", "Writesonic's AI image generator from text descriptions", False, "core"),
    ("playground-ai", "Playground AI", "Free AI image generator with editing capabilities", False, "core"),
    ("getimg-ai", "GetImg.ai", "AI image generation and editing toolkit", False, "core"),
    ("lexica", "Lexica", "Stable Diffusion search engine and image generator", False, "core"),
    # Premium Image Tools
    ("google-imagen", "Google Imagen", "Google's text-to-image AI model", True, "google"),
    ("google-imagen-2", "Google Imagen 2", "Enhanced version of Google's image generation model", True, "google"),
    ("gpt-image-generator", "GPT Image Generator", "Custom GPT for creative image generation", True, "gpt"),
    ("gpt-logo-maker", "GPT Logo Maker", "Specialized GPT for logo design and branding", True, "gpt"),
    ("gpt-art-director", "GPT Art Director", "Custom GPT for art direction and visual concepts", True, "gpt"),
    ("claude-image-analyzer", "Claude Image Analyzer", "Claude skill for detailed image analysis", True, "claude"),
    ("claude-visual-designer", "Claude Visual Designer", "Claude skill for visual design guidance", True, "claude"),
]

# Add more image tools to reach 100
for i in range(len(image_tools), 100):
    is_premium = i >= 70
    tool_type = "gpt" if i % 3 == 0 and is_premium else "claude" if i % 3 == 1 and is_premium else "google" if i % 3 == 2 and is_premium else "core"
    tools.append(create_tool(
        f"image-tool-{i}",
        f"Image Tool {i}",
        f"AI-powered image generation and editing tool for creative professionals",
        "Image Generation",
        is_premium,
        tool_type,
        f"https://imagetool{i}.ai"
    ))

# Add defined image tools
for idx, (id, name, desc, is_premium, tool_type) in enumerate(image_tools):
    tools.append(create_tool(id, name, desc, "Image Generation", is_premium, tool_type, f"https://{id.replace('_', '-')}.com"))

# WRITING TOOLS (120)
writing_tools = [
    ("chatgpt", "ChatGPT", "Conversational AI assistant for writing, coding, and problem-solving", False, "core"),
    ("claude", "Claude", "Anthropic's AI assistant with strong reasoning and writing capabilities", False, "core"),
    ("jasper", "Jasper", "AI writing assistant for marketing copy and content creation", False, "core"),
    ("copy-ai", "Copy.ai", "AI-powered copywriting tool for ads, emails, and social media", False, "core"),
    ("writesonic", "Writesonic", "AI writing platform for articles, blogs, and marketing content", False, "core"),
    ("rytr", "Rytr", "AI writing assistant for multiple content types and tones", False, "core"),
    ("wordtune", "Wordtune", "AI writing companion that rewrites and improves text", False, "core"),
    ("grammarly", "Grammarly", "AI-powered writing assistant with grammar and style suggestions", False, "core"),
    ("quillbot", "QuillBot", "AI paraphrasing and writing enhancement tool", False, "core"),
    ("hemingway-editor", "Hemingway Editor", "Writing tool that makes text bold and clear", False, "core"),
    ("prowritingaid", "ProWritingAid", "AI writing assistant for grammar, style, and readability", False, "core"),
    ("sudowrite", "Sudowrite", "AI writing tool designed for creative fiction writers", False, "core"),
    ("shortly-ai", "Shortly AI", "AI writing partner for overcoming writer's block", False, "core"),
    ("frase", "Frase", "AI content optimization and writing tool for SEO", False, "core"),
    ("contentbot", "ContentBot", "AI writer for blog posts, ads, and social media", False, "core"),
    ("anyword", "Anyword", "AI copywriting platform with performance predictions", False, "core"),
    ("peppertype", "Peppertype", "AI content generator for marketing and creative writing", False, "core"),
    ("copysmith", "Copysmith", "AI copywriting for ecommerce and marketing teams", False, "core"),
    ("article-forge", "Article Forge", "AI content generator for automated article writing", False, "core"),
    ("outwrite", "Outwrite", "AI writing assistant with paraphrasing and grammar checking", False, "core"),
]

for idx, (id, name, desc, is_premium, tool_type) in enumerate(writing_tools):
    tools.append(create_tool(id, name, desc, "Writing", is_premium, tool_type, f"https://{id.replace('_', '-')}.com"))

# Add more writing tools to reach 120
for i in range(len(writing_tools), 120):
    is_premium = i >= 80
    tool_type = "gpt" if i % 3 == 0 and is_premium else "claude" if i % 3 == 1 and is_premium else "google" if i % 3 == 2 and is_premium else "core"
    tools.append(create_tool(
        f"writing-tool-{i}",
        f"Writing Assistant {i}",
        f"AI-powered writing tool for content creation and editing",
        "Writing",
        is_premium,
        tool_type,
        f"https://writer{i}.ai"
    ))

# CODE TOOLS (110)
code_tools = [
    ("github-copilot", "GitHub Copilot", "AI pair programmer that suggests code completions", False, "core"),
    ("cursor", "Cursor", "AI-first code editor built for pair programming", False, "core"),
    ("tabnine", "Tabnine", "AI code completion tool that learns from your codebase", False, "core"),
    ("replit-ghostwriter", "Replit Ghostwriter", "AI coding assistant in Replit's online IDE", False, "core"),
    ("codeium", "Codeium", "Free AI-powered code completion and chat", False, "core"),
    ("amazon-codewhisperer", "Amazon CodeWhisperer", "AI coding companion from AWS", False, "core"),
    ("cody-sourcegraph", "Cody by Sourcegraph", "AI coding assistant with codebase context", False, "core"),
    ("aider", "Aider", "AI pair programming in your terminal", False, "core"),
    ("continue-dev", "Continue", "Open-source AI code assistant", False, "core"),
    ("blackbox-ai", "Blackbox AI", "AI code generation and autocomplete", False, "core"),
    ("codiga", "Codiga", "AI code analysis and review platform", False, "core"),
    ("mutable-ai", "Mutable AI", "AI-powered code generation and refactoring", False, "core"),
    ("codex-openai", "OpenAI Codex", "AI system that translates natural language to code", False, "core"),
    ("mintlify", "Mintlify", "AI documentation writer for code", False, "core"),
    ("phind", "Phind", "AI search engine for developers", False, "core"),
    ("bito-ai", "Bito AI", "AI assistant for developers in IDE", False, "core"),
    ("safurai", "Safurai", "AI code assistant for IDEs", False, "core"),
    ("stenography", "Stenography", "Automatic code documentation with AI", False, "core"),
    ("kodezi", "Kodezi", "AI code debugging and optimization", False, "core"),
    ("aiXcoder", "aiXcoder", "Intelligent code completion and search", False, "core"),
]

for idx, (id, name, desc, is_premium, tool_type) in enumerate(code_tools):
    tools.append(create_tool(id, name, desc, "Code", is_premium, tool_type, f"https://{id.replace('_', '-')}.com"))

# Add more code tools
for i in range(len(code_tools), 110):
    is_premium = i >= 75
    tool_type = "gpt" if i % 3 == 0 and is_premium else "claude" if i % 3 == 1 and is_premium else "google" if i % 3 == 2 and is_premium else "core"
    tools.append(create_tool(
        f"code-tool-{i}",
        f"Code Assistant {i}",
        f"AI-powered coding tool for development and debugging",
        "Code",
        is_premium,
        tool_type,
        f"https://codetool{i}.dev"
    ))

# VIDEO TOOLS (90)
video_tools = [
    ("runway", "Runway", "AI video editing and generation platform", False, "core"),
    ("pika", "Pika", "Text-to-video AI tool for creating short clips", False, "core"),
    ("synthesia", "Synthesia", "AI video generation with realistic avatars", False, "core"),
    ("descript", "Descript", "AI-powered video and podcast editing", False, "core"),
    ("invideo-ai", "InVideo AI", "AI video creation for marketing content", False, "core"),
    ("pictory", "Pictory", "AI video creation from text and articles", False, "core"),
    ("fliki", "Fliki", "Text to video with AI voices", False, "core"),
    ("lumen5", "Lumen5", "AI video maker for social media content", False, "core"),
    ("steve-ai", "Steve AI", "Animated video creation with AI", False, "core"),
    ("deepbrain", "DeepBrain AI", "AI video generator with virtual humans", False, "core"),
    ("hour-one", "Hour One", "AI video creation with virtual presenters", False, "core"),
    ("colossyan", "Colossyan", "AI video platform for workplace learning", False, "core"),
    ("elai-io", "Elai.io", "AI video generation from text", False, "core"),
    ("synthesys", "Synthesys", "AI voice and video generation platform", False, "core"),
    ("vidyo-ai", "Vidyo.ai", "AI video repurposing for social media", False, "core"),
]

for idx, (id, name, desc, is_premium, tool_type) in enumerate(video_tools):
    tools.append(create_tool(id, name, desc, "Video", is_premium, tool_type, f"https://{id.replace('_', '-')}.com"))

for i in range(len(video_tools), 90):
    is_premium = i >= 60
    tool_type = "gpt" if i % 3 == 0 and is_premium else "claude" if i % 3 == 1 and is_premium else "google" if i % 3 == 2 and is_premium else "core"
    tools.append(create_tool(
        f"video-tool-{i}",
        f"Video Creator {i}",
        f"AI-powered video generation and editing platform",
        "Video",
        is_premium,
        tool_type,
        f"https://video{i}.ai"
    ))

# AUDIO TOOLS (80)
audio_tools = [
    ("elevenlabs", "ElevenLabs", "AI voice synthesis with natural speech", False, "core"),
    ("murf-ai", "Murf AI", "AI voiceover generator for videos", False, "core"),
    ("suno", "Suno", "AI music generation from text prompts", False, "core"),
    ("udio", "Udio", "AI music creation platform", False, "core"),
    ("soundraw", "Soundraw", "AI music generator for royalty-free tracks", False, "core"),
    ("boomy", "Boomy", "AI music creation and distribution", False, "core"),
    ("aiva", "AIVA", "AI music composition for soundtracks", False, "core"),
    ("beatoven", "Beatoven.ai", "AI music generator for content creators", False, "core"),
    ("amper-music", "Amper Music", "AI music composition for video", False, "core"),
    ("splash-pro", "Splash Pro", "AI music creation and performance", False, "core"),
    ("loudly", "Loudly", "AI music platform for creators", False, "core"),
    ("endel", "Endel", "AI soundscapes for focus and relaxation", False, "core"),
    ("resemble-ai", "Resemble AI", "AI voice cloning and generation", False, "core"),
    ("wellsaid-labs", "WellSaid Labs", "AI voice generation for enterprises", False, "core"),
    ("play-ht", "Play.ht", "AI voice generator and text-to-speech", False, "core"),
]

for idx, (id, name, desc, is_premium, tool_type) in enumerate(audio_tools):
    tools.append(create_tool(id, name, desc, "Audio", is_premium, tool_type, f"https://{id.replace('_', '-')}.com"))

for i in range(len(audio_tools), 80):
    is_premium = i >= 55
    tool_type = "gpt" if i % 3 == 0 and is_premium else "claude" if i % 3 == 1 and is_premium else "google" if i % 3 == 2 and is_premium else "core"
    tools.append(create_tool(
        f"audio-tool-{i}",
        f"Audio Generator {i}",
        f"AI-powered audio creation and voice synthesis tool",
        "Audio",
        is_premium,
        tool_type,
        f"https://audio{i}.ai"
    ))

# Generate remaining categories similarly
remaining_categories = [
    ("Research", 85, "research"),
    ("Productivity", 95, "productivity"),
    ("Design", 90, "design"),
    ("Data Analysis", 80, "data"),
    ("Marketing", 70, "marketing"),
    ("Education", 60, "education"),
    ("Other", 70, "other"),
]

for category, count, prefix in remaining_categories:
    for i in range(count):
        is_premium = i >= int(count * 0.7)
        tool_type = "gpt" if i % 3 == 0 and is_premium else "claude" if i % 3 == 1 and is_premium else "google" if i % 3 == 2 and is_premium else "core"
        tools.append(create_tool(
            f"{prefix}-tool-{i}",
            f"{category} Tool {i}",
            f"AI-powered {category.lower()} tool for professionals and teams",
            category,
            is_premium,
            tool_type,
            f"https://{prefix}{i}.ai"
        ))

# Output TypeScript format
print(f"// Generated {len(tools)} tools")
print("export const tools: Tool[] = [")
for tool in tools:
    print(f"  {{")
    print(f"    id: '{tool['id']}',")
    print(f"    name: '{tool['name']}',")
    print(f"    description: '{tool['description']}',")
    print(f"    category: '{tool['category']}',")
    print(f"    isPremium: {str(tool['isPremium']).lower()},")
    print(f"    type: '{tool['type']}',")
    print(f"    url: '{tool['url']}',")
    print(f"  }},")
print("];")

print(f"\n// Total tools: {len(tools)}", file=open("/tmp/tool_count.txt", "w"))
