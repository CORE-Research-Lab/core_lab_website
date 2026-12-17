import Image from 'next/image';
import { artworkSection } from '@/data/home';
import { GiftRibbon } from '@/Components/Holiday/ArtworkDecorations';
import NameCardMaker from '@/Components/Holiday/NameCardMaker';
import SnowflakeCutter from '@/Components/Holiday/SnowflakeCutter';
import StickyNoteWindow from '@/Components/Holiday/StickyNoteWindow';
import TreeTrimmer from '@/Components/Holiday/TreeTrimmer';
import { holiday } from '@/data/holiday';
import PageHeader from '@/Components/UI/PageHeader';

export const metadata = {
  title: 'Lab Artwork',
  description: 'Artwork, office decorations, and visual notes made by CORE Lab members.',
};

// The holiday theme's interactive cards, with the place each one takes in the
// grid. They are spread out so the lab's own pieces still show in the first row.
const handsOnCards = [
  [0, SnowflakeCutter],
  [4, NameCardMaker],
  [8, TreeTrimmer],
  [9, StickyNoteWindow],
];

export default function ArtworkPage() {
  const cards = artworkSection.items.map((artwork, index) => (
    <figure
      className='flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm'
      key={`${artwork.artist}-${index}`}
    >
      <Image
        src={artwork.image}
        alt={`Artwork by ${artwork.artist}`}
        className='aspect-4/3 w-full bg-slate-50 object-cover'
        sizes='(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 380px'
      />
      {holiday.enabled && <GiftRibbon index={index} />}
      <figcaption className='flex flex-1 flex-col p-5'>
        <h2 className='text-base font-semibold text-brand'>Artist: {artwork.artist}</h2>
        <p className='mt-2 text-sm leading-6 text-slate-600'>{artwork.description}</p>
      </figcaption>
    </figure>
  ));

  if (holiday.enabled) {
    handsOnCards.forEach(([position, Card]) => {
      cards.splice(position, 0, <Card key={`hands-on-${position}`} />);
    });
  }

  return (
    <>
      <PageHeader
        title={artworkSection.title}
        description={artworkSection.description}
        holidayArt='artwork'
      />
      <div className='page-shell grid grid-cols-auto gap-6 pb-16'>{cards}</div>
    </>
  );
}
