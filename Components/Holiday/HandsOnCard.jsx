/** The frame shared by the artwork page's interactive cards: the same card as
    a real piece, except that the visitor is the artist. */
export const HandsOnCard = ({ picture, description, children }) => (
  <figure className='flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm'>
    <div className='relative aspect-4/3 w-full bg-brand-dark'>{picture}</div>
    <figcaption className='flex flex-1 flex-col items-start p-5'>
      <h2 className='text-base font-semibold text-brand'>Artist: You</h2>
      <p className='mt-2 text-sm leading-6 text-slate-600'>{description}</p>
      <div className='mt-4 flex w-full flex-wrap items-center gap-2'>{children}</div>
    </figcaption>
  </figure>
)

export const CardButton = (props) => (
  <button
    type='button'
    className='cursor-pointer rounded-lg border border-brand/25 bg-white px-4 py-2 text-sm font-semibold text-brand transition-colors hover:border-brand hover:bg-brand-soft disabled:cursor-default disabled:border-slate-200 disabled:bg-white disabled:text-slate-400'
    {...props}
  />
)
