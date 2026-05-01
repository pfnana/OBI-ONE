// Voice version (what Gemini outputs / ElevenLabs receives) -> Display version (what user sees)
// Order matters: longer, more specific phrases must come first.
const VOICE_TO_DISPLAY = [
  ['All ova da faaakinn gahhhfff', 'All over the fucking gaff'],
  ['Whodaforkayew', 'Who the fuck are you'],
  ['de-zaiii-eeer', 'desire'],
  ['Hinexperience', 'inexperience'],
  ['As a managahhh', 'as a manager'],
  ['Boat sides', 'Both sides'],
  ['Time and air of anything', 'time of day or anything'],
  ['Quickry quickry quickry', 'Quickly quickly quickly'],
  ['calture', 'culture'],
  ['doc, speaks like a doc', 'dog, speaks like a dog'],
  ["it's a doc", "it's a dog"],
  ['fucking doc', 'fucking dog'],
  ['\\bmate\\b', 'mayte'],
];

function transformVoiceToDisplay(text) {
  let result = text;
  for (const [pattern, replacement] of VOICE_TO_DISPLAY) {
    const regex = new RegExp(pattern, 'gi');
    result = result.replace(regex, (match) => {
      if (match[0] === match[0].toUpperCase()) {
        return replacement[0].toUpperCase() + replacement.slice(1);
      }
      return replacement;
    });
  }
  return result;
}

window.transformVoiceToDisplay = transformVoiceToDisplay;
