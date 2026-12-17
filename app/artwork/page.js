import Image from 'next/image';
import { FaEnvelope } from 'react-icons/fa';
import { artworkSection } from '@/data/home';
import { contactEmails } from '@/data/navigation';
import { GiftRibbon } from '@/Components/Holiday/ArtworkDecorations';
import FireworkSky from '@/Components/Holiday/FireworkSky';
import NameCardMaker from '@/Components/Holiday/NameCardMaker';
import SnowflakeCutter from '@/Components/Holiday/SnowflakeCutter';
import StickyNoteWindow from '@/Components/Holiday/StickyNoteWindow';
import TreeTrimmer from '@/Components/Holiday/TreeTrimmer';
import PageHeader from '@/Components/UI/PageHeader';

export const metadata = {
  title: 'Lab Artwork',
  description: 'Artwork, office decorations, and visual notes made by CORE Lab members.',
};

// The grid while the holiday theme is on, in reading order: the visitor's
// interactive cards among the lab's pieces, which are named by their ids in
// data/home. A piece left out is hidden until the theme is off again.
const holidayGrid = [
  TreeTrimmer, 'michael-name-card', SnowflakeCutter,
  'andrew-name-card', NameCardMaker, 'lisa-name-card',
  'pokemon-door', StickyNoteWindow, 'whiteboard',
  'tetris-window',
];

const ArtworkCard = ({ artwork, ribbon }) => (
  <figure className='flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm'>
    <Image
      src={artwork.image}
      alt={`Artwork by ${artwork.artist}`}
      className='aspect-4/3 w-full bg-slate-50 object-cover'
      sizes='(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 380px'
    />
    {ribbon}
    <figcaption className='flex flex-1 flex-col p-5'>
      <h2 className='text-base font-semibold text-brand'>Artist: {artwork.artist}</h2>
      <p className='mt-2 text-sm leading-6 text-slate-600'>{artwork.description}</p>
    </figcaption>
  </figure>
);

const renderHolidayCard = (entry, index) => {
  if (typeof entry !== 'string') {
    const HandsOnCard = entry;
    return <HandsOnCard key={index} />;
  }

  const artwork = artworkSection.items.find((item) => item.id === entry);
  return <ArtworkCard key={entry} artwork={artwork} ribbon={<GiftRibbon index={index} />} />;
};

const { submission } = artworkSection;

// Mail apps expect CRLF line breaks in a mailto body.
const submissionLink = `mailto:${contactEmails.join(',')}?subject=${encodeURIComponent(submission.emailSubject)}&body=${encodeURIComponent(submission.emailBody.replace(/\n/g, '\r\n'))}`;

const SubmissionCard = () => (
  <div className='flex min-h-64 flex-col items-center justify-center rounded-xl border-2 border-dashed border-brand-line bg-brand-soft/40 p-6 text-center'>
    <h2 className='text-subsection font-semibold text-brand-dark'>{submission.title}</h2>
    <a
      href={submissionLink}
      className='mt-5 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark'
    >
      <FaEnvelope className='size-4' aria-hidden='true' />
      {submission.action}
    </a>
  </div>
);

export default function ArtworkPage() {
  return (
    <>
      <PageHeader
        title={artworkSection.title}
        description={artworkSection.description}
        holidayArt='artwork'
      />
      {/* Two arrangements, of which only one is ever displayed. */}
      <div className='page-shell grid grid-cols-auto gap-6 pb-16 christmas:hidden'>
        <div className='hidden new-year:grid' data-nosnippet><FireworkSky /></div>
        {artworkSection.items.map((artwork) => <ArtworkCard key={artwork.id} artwork={artwork} />)}
        <SubmissionCard />
      </div>
      <div className='page-shell hidden grid-cols-auto gap-6 pb-16 christmas:grid' data-nosnippet>
        {holidayGrid.map(renderHolidayCard)}
        <SubmissionCard />
      </div>
    </>
  );
}
