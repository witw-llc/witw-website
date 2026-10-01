# Walk in the Woods website

Pushes to `main` deploy explicitly listed static files to Fastmail using curl/WebDAV.
This is a public repository: commit only material intended to be public.

## One-time setup

In GitHub repository Settings → Secrets and variables → Actions:

- Add the Actions variable `FASTMAIL_USERNAME` with the original full Fastmail signup username.
- Add the Actions secret `FASTMAIL_FILES_PASSWORD` with the existing Files/WebDAV app password, using GitHub's secure secret-entry interface. Never commit the password.

The password stored by n0b on Olympus is not automatically available to GitHub runners.
Adding it as an Actions secret grants this repository's workflows access to it; the draft does not perform that transfer.
Protect `main` and require review for workflow changes, since workflows can access the deployment secret.

## Publish

Place website assets under `site/`. In `deploy-files.txt`, list each approved file's relative path, one per line, such as:

```
index.html
styles.css
images/logo.svg
```

The workflow requires `index.html`. It validates the entire manifest before making requests and rejects hidden paths, parent traversal, missing files and symlinks. Only these listed files are uploaded; repository metadata, workflows and documentation are outside the upload root.

The remote root is `https://myfiles.fastmail.com/walkinthewoods_llc/`.
Files retain their relative paths. Missing nested directories are created with MKCOL.
Existing files at listed paths are replaced on each deployment. Removed or unlisted files are never deleted remotely.
Deployments are serialized but are not atomic: a failed upload can leave some files updated; rerun by pushing a reviewed correction.
TLS verification stays enabled, redirects are not followed, and credentials are passed to curl via stdin, without logging them or writing credential files.

The public address is `https://walkinthewoods.llc`; its certificate provisioning is separate from WebDAV.
Deployment results are available in the repository Actions tab.

References: [Fastmail WebDAV](https://www.fastmail.help/hc/en-us/articles/1500000277882-Remote-file-access-WebDAV), [GitHub Actions secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets), [curl options](https://curl.se/docs/manpage.html).
