# Built by `python -m photolib.publish site`, from what it sends. The standard library and
# one package: photolib.hosted imports nothing else.
FROM python:3.14-slim
RUN pip install --no-cache-dir --only-binary :all: cryptography==51.0.1
WORKDIR /app
COPY photolib ./photolib
# They arrive readable by their owner alone, and it does not run as root.
RUN chmod -R a+rX /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
ENTRYPOINT ["python", "-m", "photolib.hosted"]
