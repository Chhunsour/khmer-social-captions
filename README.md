# Khmer Social Captions

**សរសេរខ្លី ឲ្យចំឈុត។** A portable writing skill for Khmer captions and English short-drama marketing across Facebook, TikTok, Instagram, YouTube and Telegram.

Two students are walking home in the rain. Each brought an umbrella. Only one is open.

> ឆត្រមានពីរ ចាំបាច់ជ្រកតែមួយធ្វើអី? 🤭

That one detail lets the viewer notice the chemistry. This skill helps an AI find that detail, write in conversational Khmer and keep release information accurate.

[Read the skill](skills/khmer-social-captions/SKILL.md) · [Khmer examples](skills/khmer-social-captions/references/voice.md) · [Compare real posts](skills/khmer-social-captions/references/field-notes.md)

## Install

With a recent [GitHub CLI](https://cli.github.com/manual/gh_skill_install), choose the line for your app. User scope makes the skill available across projects.

```sh
# Codex
gh skill install Chhunsour/khmer-social-captions khmer-social-captions --agent codex --scope user

# Claude Code
gh skill install Chhunsour/khmer-social-captions khmer-social-captions --agent claude-code --scope user

# GitHub Copilot
gh skill install Chhunsour/khmer-social-captions khmer-social-captions --agent github-copilot --scope user
```

For another assistant that supports Agent Skills, copy the entire [khmer-social-captions](skills/khmer-social-captions) directory into its skills folder. Keep the references beside `SKILL.md`. Open a new session if the host needs to refresh discovery.

## Try it

**In Khmer**

> ជួយសរសេរ caption ខ្មែរសម្រាប់ Facebook ឲ្យដូចយើងនិយាយជាមួយមិត្តភក្ដិ។ ឈុតនេះ ម៉ែទុកបាយឲ្យកូន ទោះកូនប្រាប់ថាឆ្អែតហើយក៏ដោយ។ សុំតែមួយឃ្លា។

**In Codex**

> Use $khmer-social-captions for this 15-second Reel. The guest covers her ring as the groom walks in. Keep their relationship a mystery. Give me Khmer and English, one line each.

**For an ongoing series**

> This is a teaser from episode 7. The full episode is in our app. Write a Khmer TikTok caption that tells viewers where to finish it. Keep the official title in English.

The skill produces drafts. [Story first](skills/khmer-social-captions/references/drama.md) explains the three-variation review and optional offline Node selector. Text-only briefs stay drafts. The skill has no publishing tools or credentials. Use the project’s gate before any queue or send.

## Make it remember your brand

Keep brand facts in your own project. Add a short instruction like this to point your assistant to a local caption brief.

```md
For Cambodian social posts, use the khmer-social-captions skill.
Read our local caption brief before drafting.
Use the release record for this edit's title, episode and viewing route.
```

Include the account and audience language, preferred forms of address, a few approved captions, wording to avoid, and where to verify episode availability. Keep private campaign details out of public repos. When a line gets approved, save the line and the reason it fits in the local brief.

## What informed the skill

The [comparison sheet](skills/khmer-social-captions/references/matched-posts.csv) links 16 pairs of Cambodian Instagram and TikTok posts with matching openings. Three also have a matching Facebook example. The field notes show how [Sastra Film](https://www.tiktok.com/@sastra.film/video/7719788973882608902), [Bayon TV Drama](https://www.facebook.com/reel/2176288362994704/), [Angkor DC](https://www.instagram.com/angkor.dc/reel/DhF0Aefvtj-/) and [Legend Cinema](https://www.facebook.com/reel/3705220702987035/) change the voice, emotional focus and viewing instructions. These are examples of writing choices. Public view counts cannot isolate the effect of a caption.

## Check a change

Run `python3 tests/check.py`, `node --test tests/select.test.mjs` and `gh skill publish --dry-run` from the repository root. Use the [writing trials](tests/writing-trials.md) to check the actual output, including spoilers, language claims and episode continuity.
