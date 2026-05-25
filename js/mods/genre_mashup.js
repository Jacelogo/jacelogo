export function genreMashupText(chosenGenre='') {
  const pool = ['Action', 'Horror', 'Comedy', 'Sci Fi', 'Crime Mystery', 'Thriller', 'Fantasy', 'Adventure', 'Romance', 'Educational', 'Drama', 'Biopic', 'Sports', 'Martial Arts', 'Document', 'Reality', 'Slice of Life'];
  const otherPool = pool.filter(g => g.toLowerCase() !== String(chosenGenre).toLowerCase());
  // If no chosenGenre provided or user picked "Random", choose a primary genre at random
  let primary = String(chosenGenre || '').trim();
  if(!primary || primary.toLowerCase() === 'random'){
    primary = pool[Math.floor(Math.random() * pool.length)];
  }
  const otherPool2 = pool.filter(g => g.toLowerCase() !== primary.toLowerCase());
  const other = otherPool2[Math.floor(Math.random() * otherPool2.length)];
  const merged = `${primary} / ${other}`;
  const note = `Genre Mashup (STRONG): Blend ${merged} with explicit scene ideas that fuse conventions, a tonal pivot scene, and staging/SFX tips that serve both genres.\n`;
  return { note, chosenGenre: merged };
}