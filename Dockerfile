ARG OVERLEAF_BASE_IMAGE=sharelatex/sharelatex@sha256:fa5e5a049721b0973aa6ddabd15cb04da2d492f38c685fda0805dab97d4f3c8a
FROM ${OVERLEAF_BASE_IMAGE}

USER root

# The base image uses TeX Live 2025. Pin its final repository so this package
# installation remains reproducible after the rolling CTAN repository moves on.
ARG TEXLIVE_REPOSITORY=https://ftp.math.utah.edu/pub/tex/historic/systems/texlive/2025/tlnet-final
RUN apt-get update \
    && apt-get install -y --no-install-recommends python3-pygments \
    && rm -rf /var/lib/apt/lists/* \
    && tlmgr --repository "${TEXLIVE_REPOSITORY}" install \
        adjustbox \
        appendix \
        booktabs \
        caption \
        cite \
        extsizes \
        float \
        footmisc \
        lineno \
        lipsum \
        minted \
        rsfs \
        setspace \
        subfigure \
        times \
        tocbibind \
        upquote \
    && tlmgr path add

# Preserve the public registration page that was added to the local instance.
# These files target the immutable Overleaf image digest above.
COPY docker/overrides/UserPagesController.mjs /overleaf/services/web/app/src/Features/User/UserPagesController.mjs
COPY docker/overrides/router.mjs /overleaf/services/web/app/src/router.mjs
COPY docker/overrides/register.pug /overleaf/services/web/app/views/user/register.pug
COPY docker/overrides/register.js /overleaf/services/web/app/views/user/register.js
