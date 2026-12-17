export const holiday = {
  // 'auto' follows the dates below, every year, with nothing to deploy. To
  // override them, name a season ('christmas' or 'newYear') to show it now, or
  // use 'off' for none. To preview one without changing this, add it to any
  // page's address: /?holiday=newYear
  mode: 'auto',
  // First and last days are MM/DD by each visitor's own clock. The last day is
  // included: a season ends at the midnight that closes it.
  seasons: {
    christmas: {
      firstDay: '12/01',
      lastDay: '12/31',
      // The strip along the top of every page.
      greeting: 'Merry Christmas and Happy Holidays from the CORE Lab!',
      // The banner towed behind the sleigh. Keep it short.
      banner: 'Merry Christmas & Happy Holidays!',
    },
    newYear: {
      firstDay: '01/01',
      lastDay: '01/04',
      greeting: 'Happy New Year from the CORE Lab!',
    },
  },
}
