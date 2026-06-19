# DEV-W4-T2 Logging & Observability Baseline

## Logging Format
- Structured JSON logging using Pino

## How to Run
```bash
docker build -t logging-app .
docker run -p 3000:3000 logging-app
```

## View Logs
```bash
docker logs <container-id>
```

## Observability Baseline
- Logs are structured (JSON)
- Ready for integration with Prometheus & Grafana
