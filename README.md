# Code Brew

[![Netlify Status](https://api.netlify.com/api/v1/badges/3acf8f2c-e430-4ae1-aadc-dfdf6bab6140/deploy-status)](https://app.netlify.com/sites/codebrew/deploys)

Website for the Codebrew podcast

## Uploading an Episode

1. Edit the episode, at the end you should have a `.mp3` file.
2. Go to https://brandons.awsapps.com/start
3. Sign in to AWS.
4. Open the "Codebrew" account via "Management Console".
5. Go to S3 and there should be a single bucket "episodes.codebrew.fm".
6. Follow the numbering convention of the other episodes, and upload the `.mp3` file to the bucket.
7. In this Repo, create a matching `.md` file in the episodes dir.
8. Enter the details of the episode in the following format:
```
---
title: My Cool Title
description: Brief description of the episode
episode: 69
audioUrl: https://episodes.codebrew.fm/0000-name-of-the-episode.mp3
date: January 1, 1970
---

Any additional content here will only show up on the episode page itself on the website
```
9. Run `yarn generate` to regenerate the episode manifest and rss.xml
10. Commit your changes and open a PR
11. Once the PR is merged, you're all done!
