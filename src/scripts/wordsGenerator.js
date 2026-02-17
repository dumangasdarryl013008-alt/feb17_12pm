import randomWords from "random-words";
import {
  COMMON_WORDS,
  COMMON_TAGALOG_WORDS,
  COMMON_TAGALOG_PHRASES,
} from "../constants/WordsMostCommon";
import {
  DEFAULT_DIFFICULTY,
  ENGLISH_MODE,
  TAGALOG_MODE,
  DEFAULT_WORDS_COUNT,
} from "../constants/Constants";
import { randomIntFromRange } from "./randomUtils";
import {
  generateRandomNumChras,
  generateRandomSymbolChras,
} from "./randomCharsGenerator";
import {
  VOCAB_DICTIONARIES,
  DICTIONARY_SOURCE_CATALOG,
} from "../constants/DictionaryConstants";

const wordsGenerator = (
  wordsCount,
  difficulty,
  languageMode,
  numberAddOn,
  symbolAddOn,
  wordsAddOn
) => {
  if (languageMode === ENGLISH_MODE) {
    if (difficulty === DEFAULT_DIFFICULTY && !wordsAddOn) {
      const EnglishWordList = [];
      for (let i = 0; i < DEFAULT_WORDS_COUNT; i++) {
        const rand = randomIntFromRange(0, 550);
        let wordCandidate = COMMON_WORDS[rand].val;
        if (numberAddOn) {
          wordCandidate = wordCandidate + generateRandomNumChras(1, 2);
        }
        if (symbolAddOn) {
          wordCandidate = wordCandidate + generateRandomSymbolChras(1, 1);
        }
        EnglishWordList.push({ key: wordCandidate, val: wordCandidate });
      }
      return EnglishWordList;
    }

    // hard or wordsAddOn
    const randomWordsGenerated = randomWords({
      exactly: wordsCount,
      minLength: wordsAddOn ? 8 : 0,
      maxLength: difficulty === DEFAULT_DIFFICULTY ? 10 : 15,
    });
    const words = [];
    for (let i = 0; i < wordsCount; i++) {
      let wordCandidate = randomWordsGenerated[i];
      if (numberAddOn) {
        wordCandidate = wordCandidate + generateRandomNumChras(1, 2);
      }
      if (symbolAddOn) {
        wordCandidate = wordCandidate + generateRandomSymbolChras(1, 1);
      }
      words.push({ key: wordCandidate, val: wordCandidate });
    }
    return words;
  }
  return ["something", "went", "wrong"];
};

const tagalogWordsGenerator = (
  difficulty,
  languageMode,
  numberAddOn,
  symbolAddOn,
  wordsAddOn
) => {
  if (languageMode === TAGALOG_MODE) {
    if (difficulty === DEFAULT_DIFFICULTY && !wordsAddOn) {
      const TagalogWordList = [];
      for (let i = 0; i < DEFAULT_WORDS_COUNT; i++) {
        const rand = randomIntFromRange(0, Math.min(COMMON_TAGALOG_WORDS.length - 1, 5000));
        if (COMMON_TAGALOG_WORDS[rand] && COMMON_TAGALOG_WORDS[rand].val) {
          let wordCandidateKey = COMMON_TAGALOG_WORDS[rand].key;
          let wordCandidateVal = COMMON_TAGALOG_WORDS[rand].val;
          if (numberAddOn) {
            const generatedNumber = generateRandomNumChras(1, 2);
            wordCandidateKey = wordCandidateKey + generatedNumber;
            wordCandidateVal = wordCandidateVal + generatedNumber;
          }
          if (symbolAddOn) {
            const generatedSymbol = generateRandomSymbolChras(1, 1);
            wordCandidateKey = wordCandidateKey + generatedSymbol;
            wordCandidateVal = wordCandidateVal + generatedSymbol;
          }

          TagalogWordList.push({
            key: wordCandidateKey,
            val: wordCandidateVal,
          });
        }
      }

      return TagalogWordList;
    }

    const TagalogPhrasesList = [];
    const source = wordsAddOn ? COMMON_TAGALOG_PHRASES : (difficulty === DEFAULT_DIFFICULTY ? COMMON_TAGALOG_WORDS : COMMON_TAGALOG_PHRASES);
    for (let i = 0; i < DEFAULT_WORDS_COUNT; i++) {
      const rand = randomIntFromRange(0, Math.min(source.length - 1, 5000));
      if (
        source[rand] &&
        source[rand].val
      ) {
        let wordCandidateKey = source[rand].key;
        let wordCandidateVal = source[rand].val;
        if (numberAddOn) {
          const generatedNumber = generateRandomNumChras(1, 2);
          wordCandidateKey = wordCandidateKey + generatedNumber;
          wordCandidateVal = wordCandidateVal + generatedNumber;
        }
        if (symbolAddOn) {
          const generatedSymbol = generateRandomSymbolChras(1, 1);
          wordCandidateKey = wordCandidateKey + generatedSymbol;
          wordCandidateVal = wordCandidateVal + generatedSymbol;
        }
        TagalogPhrasesList.push({
          key: wordCandidateKey,
          val: wordCandidateVal,
        });
      }
    }

    return TagalogPhrasesList;
  }
};

const wordsCardVocabGenerator = (vocabSource, chapter) => {
  const wordsList = [];
  const chapterCatalog = DICTIONARY_SOURCE_CATALOG[vocabSource];
  const chapterStartIndex = chapterCatalog[chapter][0];
  const chapterEndIndex = chapterCatalog[chapter][1];
  for (let i = chapterStartIndex; i < chapterEndIndex + 1; i++) {
    wordsList.push(VOCAB_DICTIONARIES[vocabSource][i]);
  }
  return wordsList;
};

export { wordsGenerator, tagalogWordsGenerator, wordsCardVocabGenerator };
