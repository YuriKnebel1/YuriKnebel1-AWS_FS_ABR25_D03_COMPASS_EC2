#!/bin/bash
# Monitor Dashboard Personalizado

echo "🐳 DOCKER RESOURCE MONITOR 🐳"
echo "================================"

while true; do
    clear
    echo "🐳 DOCKER RESOURCE MONITOR 🐳"
    echo "================================"
    echo "⏰ $(date)"
    echo ""
    echo "📊 CONTAINERS STATS:"
    docker stats --no-stream --format "table {{.Name}}\t{{.CPUPerc}}\t{{.MemUsage}}\t{{.MemPerc}}"
    echo ""
    echo "💾 SYSTEM MEMORY:"
    free -h | grep -E "Mem|Swap"
    echo ""
    echo "🏃 RUNNING CONTAINERS:"
    docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
    echo ""
    echo "Press Ctrl+C to exit..."
    sleep 3
done
