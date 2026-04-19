#!/bin/bash
cd /home/claude/test-disruptores

# Añadir bg-white rounded-full p-4 a todos los logos
sed -i 's/className="mx-auto mb-/className="mx-auto mb- bg-white rounded-full p-4 /g' app/page.tsx
sed -i 's/className="mx-auto mb-/className="mx-auto mb- bg-white rounded-full p-4 /g' app/test/page.tsx
sed -i 's/className="mx-auto mb-/className="mx-auto mb- bg-white rounded-full p-4 /g' app/email/page.tsx
sed -i 's/className="mx-auto mb-/className="mx-auto mb- bg-white rounded-full p-4 /g' app/resultado/page.tsx
sed -i 's/className="mx-auto mb-/className="mx-auto mb- bg-white rounded-full p-4 /g' app/engagement/page.tsx
sed -i 's/className="mx-auto mb-/className="mx-auto mb- bg-white rounded-full p-4 /g' app/calculando/page.tsx

echo "Logos arreglados"
