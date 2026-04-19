#!/bin/bash
echo "🛑 Deteniendo Docker services..."
docker stop histomed-db histomed-redis

echo "✅ Todo detenido."