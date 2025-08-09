import React, { useState, useRef, useCallback } from 'react';
import { toPng, toJpeg } from 'html-to-image';
import { generateLinkedInPost } from './services/geminiService';
import CardPreview from './components/CardPreview';
import Icon from './components/Icon';

// Helper components defined outside the main App component to prevent re-renders
const InputField = ({ id, label, value, onChange, placeholder, type = "text" }: { id: string, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder: string, type?: string }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-black mb-1 font-pixel">{label}</label>
        <input
            type={type}
            id={id}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full p-2 border-2 border-black bg-white text-black font-pixel placeholder-gray-400 focus:ring-2 focus:ring-black focus:outline-none"
        />
    </div>
);

const TextAreaField = ({ id, label, value, onChange, placeholder, rows = 4 }: { id: string, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void, placeholder: string, rows?: number }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-black mb-1 font-pixel">{label}</label>
        <textarea
            id={id}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            className="w-full p-2 border-2 border-black bg-white text-black font-pixel placeholder-gray-400 focus:ring-2 focus:ring-black focus:outline-none"
        />
    </div>
);

const templates = [
    { id: 'pixel-cluster', name: 'Pixel Cluster' },
    { id: 'neo-brutalist', name: 'Neo Brutalist' },
    { id: 'modern-gradient', name: 'Modern Gradient' },
    { id: 'minimalist-light', name: 'Minimalist Light' },
];

const aspectRatios = [
    { id: '9/13', name: 'Portrait' },
    { id: '1/1', name: 'Square' },
    { id: '9/16', name: 'Story' },
];


function App() {
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [link, setLink] = useState<string>('');
  const [image, setImage] = useState<string | null>(null);
  const [template, setTemplate] = useState<string>('pixel-cluster');
  const [aspectRatio, setAspectRatio] = useState<string>('9/13');

  const [generatedPost, setGeneratedPost] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copySuccess, setCopySuccess] = useState<string>('');
  
  const cardRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileSelect = () => fileInputRef.current?.click();

  const handleGeneratePost = useCallback(async () => {
    if (!title || !description) {
      alert('Please provide a title and description to generate a post.');
      return;
    }
    setIsLoading(true);
    setGeneratedPost('');
    try {
      const post = await generateLinkedInPost(title, description);
      setGeneratedPost(post);
    } catch (error) {
      console.error(error);
      setGeneratedPost('Failed to generate post. Please check the console for details.');
    } finally {
      setIsLoading(false);
    }
  }, [title, description]);

  const handleCopyPost = () => {
    if (!generatedPost) return;
    navigator.clipboard.writeText(generatedPost).then(() => {
      setCopySuccess('Copied!');
      setTimeout(() => setCopySuccess(''), 2000);
    }, (err) => {
      setCopySuccess('Failed');
      console.error('Could not copy text: ', err);
    });
  };

  const downloadImage = useCallback((format: 'png' | 'jpeg') => {
    if (cardRef.current === null) {
      return;
    }

    const node = cardRef.current;
    
    // Use getBoundingClientRect for more accurate dimensions including subpixels
    const rect = node.getBoundingClientRect();

    const options = {
        quality: 1,
        pixelRatio: 3, // Use a high pixel ratio for a crisp image
        width: rect.width,
        height: rect.height,
    };
    
    const downloader = format === 'png' ? toPng : toJpeg;

    downloader(node, options)
      .then((dataUrl) => {
        const a = document.createElement('a');
        // Add aspect ratio to filename for clarity
        a.download = `linkedin-card-${template}-${aspectRatio.replace('/', 'by')}.${format}`;
        a.href = dataUrl;
        a.click();
      })
      .catch((err) => {
        console.error('Oops, something went wrong!', err);
      });
  }, [template, aspectRatio]); // Added aspectRatio as a dependency

  return (
    <div className="min-h-screen bg-white text-black font-pixel p-4 sm:p-6 lg:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold">LinkedIn Card Generator</h1>
        <p className="text-lg text-gray-600 mt-2">Create & Generate Content for LinkedIn</p>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left Column: Controls */}
        <div className="flex flex-col gap-6">
            <InputField id="title" label="Card Title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Unlocking New Features" />
            <TextAreaField id="description" label="Card Description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Briefly describe the main point." rows={3} />
            <InputField id="link" label="External Link (Optional)" value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://example.com" />
            
            <div>
                <label className="block text-sm font-medium text-black mb-1 font-pixel">Custom Image</label>
                <button
                    onClick={triggerFileSelect}
                    className="w-full flex items-center justify-center gap-2 p-3 border-2 border-black bg-white text-black hover:bg-gray-100 focus:ring-2 focus:ring-black focus:outline-none transition-colors"
                >
                    <Icon name="upload" className="w-5 h-5"/>
                    <span>{image ? 'Change Image' : 'Upload Image'}</span>
                </button>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    className="hidden"
                    accept="image/png, image/jpeg, image/webp"
                />
            </div>

            <div className="border-t-2 border-black pt-6 flex flex-col gap-4">
                <button
                    onClick={handleGeneratePost}
                    disabled={isLoading || !title || !description}
                    className="w-full flex items-center justify-center gap-2 p-3 border-2 border-black bg-black text-white hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed focus:ring-2 focus:ring-offset-2 focus:ring-black focus:outline-none transition-colors"
                >
                    {isLoading ? <Icon name="spinner" className="w-5 h-5"/> : '✨ Generate Post Description'}
                </button>
                {generatedPost && (
                    <div className="relative">
                        <TextAreaField id="generatedPost" label="AI Generated Post" value={generatedPost} onChange={(e) => setGeneratedPost(e.target.value)} placeholder="" rows={8} />
                        <button
                            onClick={handleCopyPost}
                            className="absolute top-8 right-2 p-1 text-gray-500 hover:text-black transition-colors"
                            title="Copy to clipboard"
                        >
                            {copySuccess ? <span className="text-xs">{copySuccess}</span> : <Icon name="copy" className="w-5 h-5"/>}
                        </button>
                    </div>
                )}
            </div>
        </div>

        {/* Right Column: Preview */}
        <div className="flex flex-col gap-4 sticky top-8 self-start">
            <h2 className="text-2xl text-center lg:text-left">Card Preview</h2>
            
            <div className="flex flex-col gap-4">
                <div>
                    <label className="text-sm font-medium text-black font-pixel mb-2 block">Select Template</label>
                    <div className="flex flex-wrap gap-2">
                        {templates.map((t) => (
                            <button
                                key={t.id}
                                onClick={() => setTemplate(t.id)}
                                className={`px-3 py-1 border-2 border-black text-sm transition-colors ${template === t.id ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-100'}`}
                            >
                                {t.name}
                            </button>
                        ))}
                    </div>
                </div>
                 <div>
                    <label className="text-sm font-medium text-black font-pixel mb-2 block">Select Aspect Ratio</label>
                    <div className="flex flex-wrap gap-2">
                        {aspectRatios.map((r) => (
                            <button
                                key={r.id}
                                onClick={() => setAspectRatio(r.id)}
                                className={`px-3 py-1 border-2 border-black text-sm transition-colors ${aspectRatio === r.id ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-100'}`}
                            >
                                {r.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <CardPreview
                ref={cardRef}
                title={title}
                description={description}
                link={link}
                imageUrl={image}
                template={template}
                aspectRatio={aspectRatio}
            />
            <div className="flex flex-col sm:flex-row gap-4">
                <button
                    onClick={() => downloadImage('png')}
                    className="w-full flex items-center justify-center gap-2 p-3 border-2 border-black bg-white text-black hover:bg-gray-100 focus:ring-2 focus:ring-black focus:outline-none transition-colors"
                >
                    <Icon name="download" className="w-5 h-5"/>
                    <span>Download .PNG</span>
                </button>
                <button
                    onClick={() => downloadImage('jpeg')}
                    className="w-full flex items-center justify-center gap-2 p-3 border-2 border-black bg-white text-black hover:bg-gray-100 focus:ring-2 focus:ring-black focus:outline-none transition-colors"
                >
                    <Icon name="download" className="w-5 h-5"/>
                    <span>Download .JPG</span>
                </button>
            </div>
        </div>
      </main>
    </div>
  );
}

export default App;