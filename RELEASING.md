# Releasing Multifandom Studio Ultimate 4.0

The repository is set up to build desktop releases automatically with GitHub Actions.

## How to publish a release

1. Create and push a version tag like `v4.0.1`.
2. GitHub Actions will build:
   - a Windows installer (`.exe`)
   - a macOS app package (`.dmg`)
3. The workflow will publish both as a GitHub Release with the tag name.

## Trigger example

```bash
git tag v4.0.1
git push origin v4.0.1
```

## Notes

- The workflow runs on `push` tags that start with `v`.
- You can also trigger it manually from the Actions tab with `workflow_dispatch`.
