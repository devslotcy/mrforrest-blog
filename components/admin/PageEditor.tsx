/**
 * Modern Page Editor with Rich Text, Live Preview & Block Templates
 */

'use client';

import { useState } from 'react';
import {
  BoldIcon,
  ItalicIcon,
  ListBulletIcon,
  LinkIcon,
  PhotoIcon,
  EyeIcon,
  CodeBracketIcon,
  PlusCircleIcon,
} from '@heroicons/react/24/outline';

interface PageEditorProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  fieldKey: string;
}

const contentTemplates = [
  {
    name: 'Heading + Paragraph',
    icon: '📝',
    template: `<h2 class="text-2xl font-medium tracking-tight mb-4">Your Heading Here</h2>
<p class="text-neutral-600 leading-relaxed">Your paragraph content here. Write your thoughts, ideas, and information in a clear and engaging way.</p>`,
  },
  {
    name: 'Feature Card',
    icon: '✨',
    template: `<div class="bg-neutral-50 border border-neutral-200 rounded-lg p-6">
  <h3 class="font-medium mb-2">Feature Title</h3>
  <p class="text-sm text-neutral-600">Describe your feature or service here with compelling details.</p>
</div>`,
  },
  {
    name: 'Two Columns',
    icon: '📊',
    template: `<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
  <div>
    <h3 class="font-medium mb-2">Column 1</h3>
    <p class="text-sm text-neutral-600">Content for the first column.</p>
  </div>
  <div>
    <h3 class="font-medium mb-2">Column 2</h3>
    <p class="text-sm text-neutral-600">Content for the second column.</p>
  </div>
</div>`,
  },
  {
    name: 'Quote Block',
    icon: '💬',
    template: `<blockquote class="border-l-4 border-neutral-300 pl-4 py-2 my-4 italic text-neutral-700">
  "Your inspiring quote or important message goes here."
  <footer class="text-sm text-neutral-500 mt-2">— Author Name</footer>
</blockquote>`,
  },
  {
    name: 'Call to Action',
    icon: '🎯',
    template: `<div class="bg-neutral-900 text-white rounded-lg p-8 text-center">
  <h3 class="text-2xl font-medium mb-4">Ready to Get Started?</h3>
  <p class="mb-6 text-neutral-300">Take action today and make a difference.</p>
  <a href="#" class="inline-block bg-white text-neutral-900 px-6 py-3 rounded-md font-medium hover:bg-neutral-100 transition-colors">Get Started</a>
</div>`,
  },
  {
    name: 'Image + Caption',
    icon: '🖼️',
    template: `<figure class="my-6">
  <img src="/placeholder.jpg" alt="Description" class="w-full rounded-lg" />
  <figcaption class="text-sm text-neutral-500 mt-2 text-center">Image caption or description</figcaption>
</figure>`,
  },
];

export default function PageEditor({ value, onChange, label, fieldKey }: PageEditorProps) {
  const [showPreview, setShowPreview] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);

  const insertText = (before: string, after: string = '') => {
    const textarea = document.getElementById(fieldKey) as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    const newText = value.substring(0, start) + before + selectedText + after + value.substring(end);

    onChange(newText);

    // Restore focus and selection
    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + before.length + selectedText.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  const insertTemplate = (template: string) => {
    const currentValue = value || '';
    onChange(currentValue + '\n\n' + template + '\n\n');
    setShowTemplates(false);
  };

  const formatButtons = [
    {
      icon: BoldIcon,
      label: 'Bold',
      action: () => insertText('<strong>', '</strong>'),
    },
    {
      icon: ItalicIcon,
      label: 'Italic',
      action: () => insertText('<em>', '</em>'),
    },
    {
      icon: ListBulletIcon,
      label: 'List',
      action: () => insertText('<ul>\n  <li>', '</li>\n  <li>Item 2</li>\n</ul>'),
    },
    {
      icon: LinkIcon,
      label: 'Link',
      action: () => insertText('<a href="https://example.com" class="underline hover:text-neutral-600">', '</a>'),
    },
    {
      icon: PhotoIcon,
      label: 'Image',
      action: () => insertText('<img src="/path/to/image.jpg" alt="Description" class="rounded-lg" />'),
    },
    {
      icon: CodeBracketIcon,
      label: 'Code',
      action: () => insertText('<code class="bg-neutral-100 px-2 py-1 rounded text-sm">', '</code>'),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label htmlFor={fieldKey} className="block text-sm font-medium">
          {label}
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowTemplates(!showTemplates)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-md transition-colors"
          >
            <PlusCircleIcon className="w-4 h-4" />
            Templates
          </button>
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className={`flex items-center gap-2 px-3 py-1.5 text-sm rounded-md transition-colors ${
              showPreview
                ? 'bg-neutral-900 text-white'
                : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
            }`}
          >
            <EyeIcon className="w-4 h-4" />
            {showPreview ? 'Hide Preview' : 'Show Preview'}
          </button>
        </div>
      </div>

      {/* Templates Dropdown */}
      {showTemplates && (
        <div className="bg-white border border-neutral-200 rounded-lg p-4 shadow-lg">
          <h4 className="text-sm font-medium mb-3">Insert Template Block</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {contentTemplates.map((template, index) => (
              <button
                key={index}
                type="button"
                onClick={() => insertTemplate(template.template)}
                className="flex flex-col items-center gap-2 p-3 border border-neutral-200 rounded-lg hover:bg-neutral-50 hover:border-neutral-300 transition-all text-center"
              >
                <span className="text-2xl">{template.icon}</span>
                <span className="text-xs font-medium">{template.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Formatting Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 bg-neutral-50 border border-neutral-200 rounded-lg">
        {formatButtons.map((button, index) => {
          const Icon = button.icon;
          return (
            <button
              key={index}
              type="button"
              onClick={button.action}
              title={button.label}
              className="p-2 hover:bg-white hover:shadow-sm rounded transition-all"
            >
              <Icon className="w-4 h-4 text-neutral-700" />
            </button>
          );
        })}
      </div>

      {/* Split View: Editor + Preview */}
      <div className={`grid ${showPreview ? 'md:grid-cols-2' : 'grid-cols-1'} gap-4`}>
        {/* Editor */}
        <div>
          <textarea
            id={fieldKey}
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            rows={showPreview ? 20 : 15}
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent font-mono text-sm resize-y"
            placeholder="Start typing or insert a template block..."
          />
          <div className="mt-2 text-xs text-neutral-500">
            HTML and Tailwind CSS classes are supported. Use templates above for quick layouts.
          </div>
        </div>

        {/* Live Preview */}
        {showPreview && (
          <div className="border border-neutral-200 rounded-lg bg-white">
            <div className="border-b border-neutral-200 px-4 py-2 bg-neutral-50 rounded-t-lg">
              <span className="text-xs font-medium text-neutral-600">Live Preview</span>
            </div>
            <div
              className="p-6 prose prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: value || '<p class="text-neutral-400 italic">Preview will appear here...</p>' }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
