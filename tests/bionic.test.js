// Bionic Ultra Algoritmasý Sýnýr Deðer Testleri
const applyBionicUltra = (text) => {
    const len = text.length;
    if (len <= 2) return `<span class="b-bold">${text}</span>`;
    if (len === 3) return `<span class="b-bold">${text[0]}</span>${text[1]}<span class="b-bold">${text[2]}</span>`;
    if (len === 4) return `<span class="b-bold">${text.substring(0, 2)}</span>${text[2]}<span class="b-bold">${text[3]}</span>`;
    // Diðer kurallar...
    return `<span class="b-bold">${text.substring(0, 3)}</span>${text.substring(3, len - 2)}<span class="b-bold">${text.substring(len - 2)}</span>`;
};

describe('Bionic Ultra Reading Engine', () => {
    test('2 harfli kelimeyi %100 kalýn yapar', () => {
        expect(applyBionicUltra('ve')).toBe('<span class="b-bold">ve</span>');
    });

    test('3 harfli kelimede ilk ve son harfi kalýn yapar', () => {
        expect(applyBionicUltra('ile')).toBe('<span class="b-bold">i</span>l<span class="b-bold">e</span>');
    });

    test('4 harfli kelimede ilk 2 ve son 1 harfi kalýn yapar', () => {
        expect(applyBionicUltra('test')).toBe('<span class="b-bold">te</span>s<span class="b-bold">t</span>');
    });
});