# Must match app_name in infra/variables.tf
APP_NAME ?= yieldstream-ledger

dev:
	.venv/bin/uvicorn app.main:app --port 8100 --reload

test:
	.venv/bin/python -m pytest tests/ -v

build:
	docker build -t $(APP_NAME) .

build-local:
	docker build -f Dockerfile.local -t $(APP_NAME)-local .

frontend-dev:
	cd frontend && npm run dev

frontend-build:
	cd frontend && npm run build

# Regenerate the OpenAPI snapshot that powers /docs/api/* on the marketing site.
# Re-run (and commit the result) whenever routes or response models change.
openapi:
	.venv/bin/python -W ignore -c "import json; from app.main import app; print(json.dumps(app.openapi(), indent=2))" > frontend/src/marketing/docs/openapi.json

up:
	docker compose up --build

down:
	docker compose down

# ─── AWS (run `terraform apply` in infra/ first) ─────────────────────────────
# Lambda runs x86_64; build for amd64 explicitly (Apple Silicon defaults to arm64).
# --provenance=false: Lambda rejects the multi-manifest index buildx adds by default.

AWS_REGION ?= us-west-2

deploy-image:
	$(eval ECR_URL := $(shell terraform -chdir=infra output -raw ecr_repository_url))
	aws ecr get-login-password --region $(AWS_REGION) | docker login --username AWS --password-stdin $(firstword $(subst /, ,$(ECR_URL)))
	docker build --platform linux/amd64 --provenance=false -t $(ECR_URL):latest .
	docker push $(ECR_URL):latest
	aws lambda update-function-code --function-name $(APP_NAME) --image-uri $(ECR_URL):latest --region $(AWS_REGION) --no-cli-pager >/dev/null
	aws lambda update-function-code --function-name $(APP_NAME)-worker --image-uri $(ECR_URL):latest --region $(AWS_REGION) --no-cli-pager >/dev/null
	@echo "Deployed $(ECR_URL):latest to API + worker Lambdas"

# make smoke PDF=path/to/statement.pdf
smoke:
	.venv/bin/python scripts/smoke_async.py $$(terraform -chdir=infra output -raw api_url) $(PDF)
