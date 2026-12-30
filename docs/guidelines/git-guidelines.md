# Git Guidlines

## Commit Formatting

Moxie Design uses [conventional commits](https://www.conventionalcommits.org/en/v1.0.0/) standards when composing commit messages.

**_Syntax:_** `<type>[optional scope]: <description>`

### Commit Types

| Commit Type | Title                    | Description                                                                                                 |
| ----------- | ------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `feat`      | Features                 | A new feature                                                                                               |
| `fix`       | Bug Fixes                | A bug Fix                                                                                                   |
| `docs`      | Documentation            | Documentation only changes                                                                                  |
| `style`     | Styles                   | Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)      |
| `refactor`  | Code Refactoring         | A code change that neither fixes a bug nor adds a feature                                                   |
| `perf`      | Performance Improvements | A code change that improves performance                                                                     |
| `test`      | Tests                    | Adding missing tests or correcting existing tests                                                           |
| `build`     | Builds                   | Changes that affect the build system or external dependencies (example scopes: gulp, broccoli, npm)         |
| `ci`        | Continuous Integrations  | Changes to our CI configuration files and scripts (example scopes: Travis, Circle, BrowserStack, SauceLabs) |
| `chore`     | Chores                   | Other changes that don't modify src or test files                                                           |
| `revert`    | Reverts                  | Reverts a previous commit                                                                                   |

## Release Notes

`CHANGELOG.md` is generated from commit messages by `npm run bump -- <major|minor|patch>`, then shown on the Changelog page of the React and web component storybooks.

- Only `feat`, `fix`, `perf` and breaking changes are included.
- Mark breaking changes with `!` (`feat(button)!: ...`) and add a `BREAKING CHANGE:` footer that explains how to migrate.
- `0.0.x` versions are test releases and get no release notes.
- Review and edit the generated section before merging the release.
- After merging, tag the release commit as `v<version>` (for example `v0.1.0`). The next release's notes start from that tag.
