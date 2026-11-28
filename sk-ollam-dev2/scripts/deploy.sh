#!/bin/bash
# ProTech OS Deployment Script

echo "🚀 Deploying ProTech OS..."

# Check if build exists
if [ ! -d .next ]; then
  echo "⏳ Building project..."
  npm run build || exit 1
fi

# Clean previous build
rm -rf .next

echo "✅ Build successful!"
echo ""
echo "📦 Next steps:"
echo "   - For Vercel: vercel --prod"
echo "   - For Netlify: netlify deploy --prod"
echo "   - Manual: cp -r .next/public public/ && npm start"
