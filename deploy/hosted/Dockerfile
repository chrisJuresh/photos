# Built from the top of the repository by .github/workflows/release.yml. The standard library
# and one package: photolib.hosted imports nothing else.
FROM python:3.14-slim
RUN pip install --no-cache-dir --only-binary :all: cryptography==51.0.1
WORKDIR /app
COPY photolib ./photolib
# It does not run as root.
RUN chmod -R a+rX /app
# Which release this is. /healthz says it.
ARG COMMIT
ENV PHOTOLIB_COMMIT=$COMMIT PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
ENTRYPOINT ["python", "-m", "photolib.hosted"]
