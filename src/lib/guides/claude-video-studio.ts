/** Content for the "Claude Code editing studio" setup guide (/resources/claude-video-studio). */

export const GUIDE_PATH = '/resources/claude-video-studio';
export const GUIDE_HANDOUT_PATH = '/guides/claude-video-studio-handout.html';

export const guideMeta = {
  eyebrow: 'You commented "CLAUDE" · here\'s the setup',
  title: 'My Claude Code Editing Studio',
  shortTitle: 'Claude Code Video Editing Studio',
  description:
    'Turn Claude Code into a video editing studio with community skills and free tools. Every skill and repo, install commands to copy, a folder layout and ready-to-paste prompts.',
  lede:
    "Claude Code isn't a video editor on its own. It becomes one when you give it skills, made by different developers, and free tools that do the actual rendering. Claude plans and writes the code. The tools make the pixels and the sound.",
};

export const pipeline = [
  { label: 'Your script + references', kind: 'input' },
  { label: 'Claude Code', kind: 'claude' },
  { label: 'Skills', kind: 'step' },
  { label: 'FFmpeg · Chromium · Three.js', kind: 'step' },
  { label: 'MP4', kind: 'output' },
] as const;

export const workflowSteps = [
  { title: 'Drop your inputs into folders', body: 'Script, reference videos, raw footage and assets each get their own folder.' },
  { title: 'Tell Claude what you want', body: 'Plain English: the format, the length, the style, what to avoid.' },
  { title: 'Claude plans the scenes', body: 'It splits the script into timed beats and decides what happens on screen in each one.' },
  { title: 'Claude writes the animation code', body: 'The 3D scenes in my reel are Three.js code that Claude wrote for each beat.' },
  { title: 'The tools render it', body: 'A headless browser renders every frame, FFmpeg encodes the MP4, and Python mixes the sound.' },
  {
    title: 'Claude checks the frames, then you review',
    body: 'It renders test stills first and fixes overlapping or clipped text. You watch the result and say "fix it" until it\'s right.',
  },
];

export type SkillStatus = 'working' | 'needs-install';

export interface Skill {
  name: string;
  status: SkillStatus;
  repo?: { label: string; url: string };
  repoNote?: string;
  description: string;
  commands: string[];
  note?: string;
}

export const skills: Skill[] = [
  {
    name: 'lemo-opuscar',
    status: 'working',
    repo: { label: 'github.com/lemomo-ai/lemo-opuscar', url: 'https://github.com/lemomo-ai/lemo-opuscar' },
    description:
      "A library of about 99 film styles, from watercolor and ukiyo-e to satellite maps. It's also the render engine: scenes written as code are captured frame by frame and turned into video.",
    commands: ['git clone https://github.com/lemomo-ai/lemo-opuscar.git'],
    note: "Then run the setup script described in the repo's README.",
  },
  {
    name: 'earshot',
    status: 'working',
    repo: { label: 'github.com/Leonxlnx/earshot', url: 'https://github.com/Leonxlnx/earshot' },
    description:
      'Makes sound effects from text, offline. Type "coin drop" and you get a coin-drop sound. The catalogue has 900+ sounds across UI, foley and game effects.',
    commands: ['npx skills add Leonxlnx/earshot', 'pip install "earshot @ git+https://github.com/Leonxlnx/earshot"'],
  },
  {
    name: 'video-editing-skill',
    status: 'needs-install',
    repoNote: 'community skill (MIT)',
    description:
      'Talking-head editing: finds silences, removes "um"s and retakes, adds punch-ins and writes captions. FFmpeg does the cutting.',
    commands: ['pip install faster-whisper'],
    note: "For free local transcription it needs faster-whisper, which I'm adding next.",
  },
  {
    name: 'anatomy',
    status: 'working',
    repo: { label: 'github.com/wheresryan22/anatomy', url: 'https://github.com/wheresryan22/anatomy' },
    description: 'Detailed isometric diagrams that explain a technical idea as a physical object. Great for explainer B-roll.',
    commands: ['npx skills add wheresryan22/anatomy -g -a claude-code'],
  },
  {
    name: 'huashu-design',
    status: 'working',
    repo: { label: 'github.com/alchaincyf/huashu-design', url: 'https://github.com/alchaincyf/huashu-design' },
    description: 'HTML prototypes, slides and animations that export to MP4 or GIF. Useful for UI-style motion graphics.',
    commands: ['npx skills add alchaincyf/huashu-design'],
  },
  {
    name: 'my own workflow',
    status: 'working',
    repoNote: 'built for my channel',
    description:
      'A master "make video" skill that reads my brief, picks a style, plans the scenes and runs a checklist: no black frames, no clipped text, loudness checked. Plus saved house styles, so a new reel starts from a look I already like.',
    commands: [],
  },
];

export const tools = [
  { name: 'Claude Code', url: 'https://claude.com/claude-code', job: 'Plans, writes the code, runs the tools, checks the output', cost: 'Paid plan', free: false },
  { name: 'FFmpeg', url: 'https://ffmpeg.org', job: 'Cuts, encodes and muxes video and audio', cost: 'Free', free: true },
  { name: 'Three.js', url: 'https://threejs.org', job: 'The 3D scenes', cost: 'Free', free: true },
  { name: 'Playwright (Chromium)', url: 'https://playwright.dev', job: 'Renders every frame in a headless browser', cost: 'Free', free: true },
  { name: 'Whisper / faster-whisper', url: 'https://github.com/SYSTRAN/faster-whisper', job: 'Turns speech into timed text for captions and cuts', cost: 'Free, runs locally', free: true },
  { name: 'Python (numpy, scipy)', url: 'https://www.python.org', job: 'Mixes the sound effects', cost: 'Free', free: true },
];

export const toolsFootnote =
  "So the only paid piece in my setup is Claude itself. Voiceover tools like ElevenLabs are paid too, but I haven't added one yet.";

/** Folder tree lines: [indent prefix, name, comment, isFolder]. */
export const folderTree: { prefix: string; name: string; comment?: string; folder?: boolean }[] = [
  { prefix: '', name: 'video/', folder: true },
  { prefix: '├── ', name: 'Reference/', comment: 'reels whose style or structure you like', folder: true },
  { prefix: '├── ', name: 'Raw Footage/', comment: 'your recordings', folder: true },
  { prefix: '├── ', name: 'Assets/', comment: "logos you're allowed to use, images, music", folder: true },
  { prefix: '├── ', name: 'Style_Templates/', comment: "looks you've saved and want to reuse", folder: true },
  { prefix: '├── ', name: 'my_reel/', comment: 'one folder per video', folder: true },
  { prefix: '│   ├── ', name: 'script.txt' },
  { prefix: '│   ├── ', name: 'beats.js', comment: 'timed scenes (Claude writes this)' },
  { prefix: '│   ├── ', name: 'world.js', comment: '3D animation code (Claude writes this)' },
  { prefix: '│   └── ', name: 'out/', comment: 'test stills and the final MP4', folder: true },
  { prefix: '└── ', name: 'Export/', comment: 'finished videos', folder: true },
];

export interface GuidePrompt {
  id: string;
  label: string;
  skill: string;
  description: string;
  text: string;
}

export const prompts: GuidePrompt[] = [
  {
    id: 'starter',
    label: 'Starter reel',
    skill: 'lemo-opuscar · earshot',
    description: 'The prompt behind my 3D reels. Paste it once your folders are set up.',
    text: `Look at the skills and tools installed in this folder first.
Then turn script.txt into a 9:16 reel, about 50 seconds, 1080×1920.
Every scene should be a 3D animation that shows what the line is saying.
No captions. Sound effects only when something happens on screen.
Match the pacing of the videos in Reference/.
Before the full render, show me test frames and fix any text that overlaps or gets cut off.`,
  },
  {
    id: 'talking-head',
    label: 'Clean up a talking head',
    skill: 'video-editing-skill',
    description: 'Removes silences, filler words and retakes from a raw recording.',
    text: `Use the video-editing-skill on Raw Footage/take1.mp4.
Transcribe it locally with faster-whisper.
Remove silences longer than 0.4 seconds, cut the "um"s, "uh"s and false starts,
and keep only the last take of any line I repeated.
Add a subtle punch-in every 8–12 seconds.
Write an SRT caption file and YouTube chapters.
Show me the cut list before you render anything.`,
  },
  {
    id: 'sound',
    label: 'Sound design',
    skill: 'earshot',
    description: 'One sound effect per on-screen action, mixed at Reels loudness.',
    text: `Watch my_reel/out/final.mp4 and list every on-screen action with its timestamp.
Use earshot to make one sound effect for each action. Keep them subtle, no music.
Mix them under the video at about -14 LUFS for Reels,
then export a new MP4 to Export/.`,
  },
  {
    id: 'explainer',
    label: 'Explainer diagram',
    skill: 'anatomy',
    description: 'Isometric B-roll that explains a concept as a physical object.',
    text: `Use the anatomy skill to make an isometric diagram that explains how [your topic] works,
drawn as a real physical object.
Animate it for 6 seconds at 1080×1920, using the violet accent from my house style.
Export it as an MP4 I can drop straight into my edit.`,
  },
  {
    id: 'style',
    label: 'Match a reference style',
    skill: 'my own workflow',
    description: 'Turns reels you like into a reusable house style.',
    text: `Study the videos in Reference/ and write a short style guide:
pacing (cuts per second), colour palette, caption style, transitions and sound.
Save it to Style_Templates/ as a reusable house style,
then apply it to my_reel/ and show me three test frames.`,
  },
  {
    id: 'qa',
    label: 'Final QA pass',
    skill: 'any',
    description: 'Catches the mistakes before you post.',
    text: `Render test stills at 0s, 25%, 50%, 75% and the last frame.
Check for black frames, text that overlaps or is cut off,
and anything outside the 9:16 safe area.
Fix every issue you find, then show me the stills again before the full render.`,
  },
];

export const goodToKnow = [
  "Claude doesn't edit pixels itself. It writes code and runs the tools; the tools do the processing.",
  'Expect a few rounds of "fix it". Each round is a re-render, and long renders take a few minutes.',
  'Only install skills from sources you trust, and read what a setup script does before running it.',
  'Keep API keys in a .env file and out of screen recordings.',
];
