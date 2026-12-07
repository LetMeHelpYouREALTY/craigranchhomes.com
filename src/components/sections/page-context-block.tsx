import type { PageContextBlock } from '@/lib/craig-ranch-page-context';

type PageContextBlockProps = {
  block: PageContextBlock;
};

/** Unique narrative for a route — replaces shared longform dumps. */
export default function PageContextSection({ block }: PageContextBlockProps) {
  return (
    <section className='py-16 bg-white'>
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
        <h2 className='text-3xl font-bold text-[#0A2540] mb-6'>{block.heading}</h2>
        <div className='space-y-4'>
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className='text-gray-700 leading-relaxed'>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
