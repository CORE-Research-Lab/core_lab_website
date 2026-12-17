/** The bar along the top of every page. Clicking it calls the season's show. */
const GreetingStrip = ({ icon: Icon, onClick, children }) => (
  <div className='bg-brand-dark text-center text-sm font-medium text-white'>
    <button
      type='button'
      onClick={onClick}
      className='inline-flex cursor-pointer items-center gap-3 px-5 py-2 underline-offset-4 hover:underline focus-visible:outline-offset-[-4px] focus-visible:outline-white'
    >
      <Icon className='size-3.5 shrink-0 text-blue-200' aria-hidden='true' />
      {children}
      <Icon className='size-3.5 shrink-0 text-blue-200' aria-hidden='true' />
    </button>
  </div>
)

export default GreetingStrip
