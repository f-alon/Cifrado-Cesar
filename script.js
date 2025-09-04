function caesarCipher(str, shift) {
  const alphabetSize = 26;
  shift = (shift % alphabetSize + alphabetSize) % alphabetSize;
  return str.replace(/[a-z]/gi, (char) => {
    const base = char < 'a' ? 65 : 97;
    return String.fromCharCode(((char.charCodeAt(0) - base + shift) % alphabetSize) + base);
  });
}

document.getElementById('encrypt').addEventListener('click', () => {
  const text = document.getElementById('text').value;
  const shift = parseInt(document.getElementById('shift').value, 10);
  document.getElementById('result').value = caesarCipher(text, shift);
});

document.getElementById('decrypt').addEventListener('click', () => {
  const text = document.getElementById('text').value;
  const shift = parseInt(document.getElementById('shift').value, 10);
  document.getElementById('result').value = caesarCipher(text, -shift);
});
