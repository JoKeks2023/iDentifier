/** Klingen am Anfang wie ein Vokal, obwohl keiner dasteht: „an Xbox“, „an NES Classic Mini“ */
const LIKE_VOWEL = /^(Xbox|S?NES|LED|LG|HP|HTC|MP3|ROG)\b/
/** Klingen am Anfang wie „ju“ oder „w“: „a USB cable“, „a One UI phone“ */
const LIKE_CONSONANT = /^(U[A-Z\d]|Uni|One|Eu)/

/** Englischer unbestimmter Artikel zu einem Namen: „a“ oder „an“ */
export const indefinite = (name: string) => (LIKE_VOWEL.test(name) || (/^[aeiou]/i.test(name) && !LIKE_CONSONANT.test(name)) ? 'an' : 'a')
