// =====================================================
// Extract Important Keywords from Transcript
// =====================================================

// This function receives the complete transcript
// and returns the most important keywords.

export default function extractKeywords(transcript) {
  // Return empty array if transcript is empty
  if (!transcript) return [];

  // Common words to ignore
  const stopWords = [
    "i",
    "am",
    "is",
    "are",
    "was",
    "were",
    "be",
    "been",
    "being",
    "the",
    "a",
    "an",
    "to",
    "for",
    "of",
    "and",
    "or",
    "but",
    "my",
    "me",
    "you",
    "your",
    "we",
    "our",
    "they",
    "their",
    "he",
    "she",
    "it",
    "this",
    "that",
    "these",
    "those",
    "please",
    "want",
    "need",
    "can",
    "could",
    "would",
    "should",
    "will",
    "shall",
    "have",
    "has",
    "had",
    "do",
    "does",
    "did",
    "in",
    "on",
    "at",
    "with",
    "from",
    "by",
    "as",
    "if",
    "then",
    "there",
    "here",
    "hello",
    "hi",
    "thanks",
    "thank"
  ];

  // Convert to lowercase
  let words = transcript.toLowerCase();

  // Remove punctuation
  words = words.replace(/[.,!?;:()"]/g, "");

  // Split sentence into words
  words = words.split(/\s+/);

  // Remove unwanted words
  words = words.filter((word) => {
    return (
      word.length > 2 &&
      !stopWords.includes(word)
    );
  });

  // Remove duplicate words
  const uniqueWords = [...new Set(words)];

  // Return only first 8 keywords
  return uniqueWords.slice(0, 8);
}