"use client"

import { useSyncExternalStore } from 'react'

// Nothing to listen to: the year is read once, as the page loads.
const subscribe = () => () => {}
const getYear = () => new Date().getFullYear()

/** Today's year. The pages are static, so a year worked out on the server would
    stay at the last deploy's; `builtYear` only stands in until this loads. */
const CurrentYear = ({ builtYear }) => useSyncExternalStore(subscribe, getYear, () => builtYear)

export default CurrentYear
