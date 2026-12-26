# Humanizer Plugin

A DSH plugin based on the [blader/humanizer](https://github.com/blader/humanizer) skill.

## Description

Rewrite AI-sounding text so it reads like the writer without changing what it says. Use when editing or reviewing prose for AI tells.

## Installation

```bash
# Add to your DSH profile plugins
dsh plugin install /path/to/humanizer-plugin
```

## Usage

```javascript
const { humanizer } = require('humanizer-plugin');

const aiText = "It's not just a faster build tool. It's a workflow upgrade that saves hours every week.";
const humanText = humanizer(aiText);
// Output: "The new build tool runs faster and saves hours every week."
```

## Patterns Covered

- **not X but Y** - Removes negative half when it invents a position
- **One-line closers** - Cuts verdicts that repeat the paragraph
- **Sayings that sound deep** - Removes vague deep-sounding phrases

## License

MIT