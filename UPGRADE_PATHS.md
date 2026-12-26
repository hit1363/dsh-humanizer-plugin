# Upgrade Paths for Humanizer Plugin

## How Updates from Original Repo Work

This plugin is based on [blader/humanizer](https://github.com/blader/humanizer). When the original repo updates, here's how the plugin would get updated:

### 1. Monitoring the Original Repo
- Watch [github.com/blader/humanizer](https://github.com/blader/humanizer) for releases and changes
- The original repo currently at version `5.0.2`

### 2. Pulling Updates
When the original repo publishes a new version (e.g., `5.1.0`):

```bash
# Update the skill files from the upstream
cd F:\custom _plugin\humanizer-plugin\humanizer-skill

# Replace SKILL.md with latest from upstream
# Replace index.js with latest from upstream

# Update version in plugin.json
# Update version in SKILL.md metadata
```

### 3. Version Bumping
Update version numbers in:
- `plugin.json`: `"version": "new-version"`
- `SKILL.md`: `metadata: version: "new-version"`

### 4. Changelog
Review `CHANGELOG.md` from the original repo for:
- New patterns added
- Patterns removed or changed
- Breaking changes to the API

### 5. Testing
After updating:
- Test the humanizer function with sample texts
- Verify all patterns still work correctly
- Check for any API changes in the skill

## Current Version
- Plugin: `5.0.2` (matching original)
- Skill: `5.0.2` (matching original)

## Update Checklist
- [ ] Check original repo for new version
- [ ] Update SKILL.md if patterns changed
- [ ] Update index.js if API changed
- [ ] Bump version in plugin.json and SKILL.md
- [ ] Test the updated plugin