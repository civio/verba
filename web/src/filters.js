// Formatting helpers used from several templates, as `$filters.formatTime(...)`.
// They were Vue 2 filters, which Vue 3 dropped.

export function formatTime(time) {
  const min = Math.floor(time / 60)
  const sec = time % 60
  return `${min}'${sec < 10 ? '0' + sec : sec}''`
}

export function imageURL(programme) {
  // We don't have the URL in the database right now, so we generate it from its id,
  // which is not totally robust, but works ok right now.
  const filename = programme.title
    .toLowerCase()
    .replace(/[ /]/g, '-')
    .replace(/-+/g, '-')
  return `https://img2.rtve.es/v/${filename}_${programme.id}.png`
}
