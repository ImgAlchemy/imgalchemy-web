# Security policy

ImgAlchemy converts people's images, most of them in the browser and some on our server. We take
reports about anything that could expose those files, or the people who convert them, seriously.

## Supported versions

Only the latest release and the `develop` branch receive security fixes.

## Reporting a vulnerability

Please do **not** open a public issue. Report it privately through GitHub:
[Report a vulnerability](https://github.com/ImgAlchemy/imgalchemy-web/security/advisories/new),
or by e-mail to [contact@imgalchemy.com](mailto:contact@imgalchemy.com).

Include what you found, the steps or a proof of concept to reproduce it, and the impact you
expect. If the report involves a file that triggers the problem, attach it to the advisory, not
to a public issue.

What happens next:

- you get an answer within 3 working days;
- we confirm the problem, agree with you on a fix and a disclosure date, and keep you informed;
- once the fix is released, the advisory is published and you are credited if you wish.

## Scope

In scope: the web app at https://imgalchemy.com, the conversion API, the Docker image and this repository's code and CI.
Particularly welcome: ways to read another person's files, to bypass the one-hour deletion, to
run code through a crafted image (decoders, ImageMagick, LibRaw, PDFium, SVG), to make the server
exhaust its resources with a single file, or to get past the content security policy.

Out of scope: denial of service by sheer volume of requests, missing best practices without a
practical impact, reports produced only by automated scanners, and social engineering.

## Safe harbor

Good-faith research that respects this policy, avoids privacy violations and service disruption,
and only uses files you own is welcome; we will not take legal action against it.
