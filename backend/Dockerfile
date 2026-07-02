FROM python:3.12-slim

# Install uv from the official prebuilt binary image
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

# Set working directory
WORKDIR /app

# Copy dependency files
COPY pyproject.toml uv.lock ./

# Compile dependencies into a virtual environment
# --no-install-project skips trying to install the local package (since backend code isn't copied yet)
RUN uv sync --frozen --no-dev --no-install-project

# Copy application source code
COPY . .

# Place the virtual environment's bin folder at the front of the PATH
ENV PATH="/app/.venv/bin:$PATH"

# Expose FastAPI port
EXPOSE 8000

# Use python standard library health check to keep container tiny and avoid curl/wget installs
HEALTHCHECK --interval=10s --timeout=5s --start-period=5s --retries=3 \
  CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/health', timeout=5)" || exit 1

# Run uvicorn (which will run from the virtual environment)
CMD ["uvicorn", "api:app", "--host", "0.0.0.0", "--port", "8000"]
