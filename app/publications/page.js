import { Suspense } from 'react';
import Papers from '@/Components/Publications/Papers';
import Posters from '@/Components/Publications/Posters';
import PageHeader from '@/Components/UI/PageHeader';
import SectionNav from '@/Components/UI/SectionNav';
import { publicationsPage } from '@/data/publications';

export const metadata = {
  title: 'Publications',
  description: 'Papers and posters from the CORE Lab and its collaborators.',
};

const navSections = [
  { id: 'posters', label: publicationsPage.postersTitle },
  { id: 'papers', label: publicationsPage.papersTitle },
];

export default function Publications() {
  return (
    <>
      <PageHeader
        title='Publications'
        holidayArt='publications'
        description='Everything the lab has published or presented, from full papers to conference posters.'
      />
      <div className='page-shell with-section-nav grid items-start gap-x-12 pb-16 lg:grid-cols-[14rem_minmax(0,1fr)]'>
        <SectionNav sections={navSections} />
        <div className='min-w-0'>
          <Posters />
          {/* Papers reads its filters from the URL, which needs a Suspense
              boundary for the rest of the page to stay statically rendered. */}
          <Suspense>
            <Papers />
          </Suspense>
        </div>
      </div>
    </>
  );
}
