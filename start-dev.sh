#!/bin/bash
echo "🐳 Levantando Docker services..."
docker start histomed-db histomed-redis 2>/dev/null || \
docker run --name histomed-db -e POSTGRES_USER=histomed -e POSTGRES_PASSWORD=histomed123 -e POSTGRES_DB=histomed_dev -p 5432:5432 -d postgres:16 && \
docker run --name histomed-redis -p 6379:6379 -d redis:7

echo "⏳ Esperando a que Postgres esté listo..."
sleep 3

echo "🚀 Arrancando backend y frontend..."
pnpm dev