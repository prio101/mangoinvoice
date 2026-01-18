#!/bin/bash

# Invoice Generator - Quick Setup Script

echo "======================================"
echo "Invoice Generator - Setup"
echo "======================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✓ Node.js is installed"
node --version

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✓ npm is installed"
npm --version

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✓ Dependencies installed successfully"
    echo ""
    echo "======================================"
    echo "✨ Setup Complete!"
    echo "======================================"
    echo ""
    echo "🚀 To start development:"
    echo "   npm run dev"
    echo ""
    echo "📦 To build for distribution:"
    echo "   npm run dist"
    echo ""
    echo "📚 Documentation:"
    echo "   - README.md - Project overview"
    echo "   - DEVELOPMENT.md - Development guide"
    echo ""
else
    echo "❌ Failed to install dependencies"
    exit 1
fi
