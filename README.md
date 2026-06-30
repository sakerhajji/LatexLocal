# LatexLocal

Portable Docker deployment for a local Overleaf Community Edition instance.
It includes:

- Overleaf Community Edition with a public `/register` page.
- MongoDB 8 replica set and Redis 6.2.
- Local LaTeX compilation configured for Community Edition.
- Common report packages including `minted`, `caption`, `adjustbox`,
  `tocbibind`, `subfigure`, and Times-compatible fonts.
- Python Pygments support for highlighted `minted` source code.
- Persistent Docker volumes for projects, accounts, and application data.

## Requirements

- Docker Desktop or Docker Engine
- Docker Compose v2
- An x86-64 machine
- At least 4 GB of memory available to Docker

## Start On A New Machine

Clone the repository and enter its directory:

```powershell
git clone https://github.com/sakerhajji/LatexLocal.git
cd LatexLocal
Copy-Item .env.example .env
```

Edit `.env`. Replace `OVERLEAF_INVITE_TOKEN_SECRET` with a random value. You
can generate one in PowerShell:

```powershell
$bytes = New-Object byte[] 32
[Security.Cryptography.RandomNumberGenerator]::Fill($bytes)
[Convert]::ToBase64String($bytes)
```

Build and start the stack:

```powershell
docker compose up -d --build
docker compose ps
```

Open:

- Signup: http://localhost/register
- Login: http://localhost/login
- Projects: http://localhost/project

The first Docker build installs the additional TeX font package and can take a
few minutes. Later starts reuse the built image.

Standard LaTeX's `report` class supports only 10pt, 11pt, and 12pt text. For a
14pt report, use `\documentclass[14pt]{extreport}`; the required `extsizes`
package is included in this image.

## Create An Administrator

Create an admin account from the repository directory:

```powershell
docker compose exec sharelatex bash -lc "cd /overleaf/services/web && node modules/server-ce-scripts/scripts/create-user.mjs --admin --email=admin@example.com"
```

Open the activation URL printed by the command and choose a password. No
default passwords or account credentials are stored in this repository.

## Common Commands

```powershell
docker compose logs -f sharelatex
docker compose restart
docker compose down
docker compose pull
```

Use `docker compose down` to stop the application without deleting data. Do
not add `--volumes` unless you intentionally want to erase all local projects
and accounts.

## Docker Image

Every push to `main` builds the custom image through GitHub Actions and
publishes it as:

```text
ghcr.io/sakerhajji/latexlocal:latest
```

To use the registry image instead of building locally, set this in `.env`:

```dotenv
LATEXLOCAL_IMAGE=ghcr.io/sakerhajji/latexlocal:latest
```

Then start without a build:

```powershell
docker compose pull sharelatex
docker compose up -d --no-build
```

If the GitHub package is private, authenticate first with `docker login
ghcr.io`, or build locally with `docker compose up -d --build`.

## Data And Migration

Application state is stored in the `latexlocal_overleaf_data`,
`latexlocal_mongo_data`, and `latexlocal_redis_data` Docker volumes. These
volumes are intentionally excluded from Git because they contain projects,
accounts, and private data.

The source report that was previously committed is not part of the current
branch tip. It remains available in the repository's earlier Git history.

## Security

Overleaf Community Edition compiles LaTeX locally without Server Pro's
sandboxed sibling containers. The public signup page is therefore intended
only for localhost or a trusted private network. Do not expose this deployment
directly to the public internet without authentication, HTTPS, network
controls, backups, and a proper isolation strategy.

The Overleaf-derived override files are distributed under the repository's
GNU Affero General Public License.
