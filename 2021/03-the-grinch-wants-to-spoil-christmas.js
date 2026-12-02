function isValid(letter) {
  for (let i = 0; i < letter.length; i++) {
    if (letter[i] === '(' && !validateParenthesis(letter, i)) {
      return false;
    }
  }
  return true;
}

const regExp = new RegExp('[{\[()]', 'g');

const validateParenthesis = (letter, i) => {
  const chunk = letter.substring(i);
  const gift = chunk.substring(0, chunk.indexOf(')') + 1);
  if (gift) {
    const parenthesisContent = gift.substring(1, gift.length - 1);
    return parenthesisContent.trim().length > 0 && !regExp.test(parenthesisContent);
  }
  return false;
}

const letters = [
  'bici coche (balón) bici coche peluche',
  '(muñeca) consola bici',
  'bici coche (balón bici coche',
  'peluche (bici [coche) bici coche balón',
  '(peluche {) bici',
  '() bici'
];

letters.forEach(letter => console.log(isValid(letter)));
