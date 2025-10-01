let customerLanguage = prompt(`Which language do you prefer? ("es" / "de" / "en" / "fr")`)

if (customerLanguage === 'es') {
    console.log('Hello World translated in Spanish is: Hola Mundo')
} else if (customerLanguage === 'de') {
    console.log('Hello World translated in German is: Hallo Welt')
} else if (customerLanguage === 'fr') {
    console.log('Hello World translated in French is: Bonjour le monde')
} else {
    console.log('Hello World translated in English is: Hello World')
}