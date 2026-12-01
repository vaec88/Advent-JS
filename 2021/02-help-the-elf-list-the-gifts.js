const letter = 'bici coche balón _playstation bici coche peluche';

function listGifts(letter) {
  const validGifts = letter
    .trim()
    .split(' ')
    .filter(gift => gift.length > 0 && !gift.startsWith('_'));

  let gifts = {};
  validGifts.forEach(key => gifts[key] = (gifts[key] || 0) + 1);
  return gifts;
}

const gifts = listGifts(letter);

console.log(gifts);
