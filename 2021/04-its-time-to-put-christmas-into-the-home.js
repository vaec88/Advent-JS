function createXmasTree(height) {
  let spaces = '';
  let leaves = '';
  let tree = '';

  for (let i = 1; i <= height; i++) {
    spaces = '_'.repeat(height - i);
    leaves = '*'.repeat(i * 2 - 1);
    tree += spaces + leaves + spaces + '\n';
  }

  spaces = '_'.repeat(height - 1);
  const trunk = spaces + '#' + spaces;
  return tree + trunk + '\n' + trunk;
}

console.log(createXmasTree(5));
